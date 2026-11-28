import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Item, RoomDef } from '../../shared/types'
import { useApp } from '../../shared/store'
import { LensFlare } from '../../shared/FilmMood'
import StickyNote from '../items/StickyNote'

/* Hand-painted, animated kitchen (public/assets/kitchen/). The painting is decorative; the sticky notes are real
 * buttons laid over it. Note positions come from the kitchen slots in rooms.ts (x, y = % of the painting).
 *
 * Layout, recomputed on resize and text-size changes:
 *  1. map each slot's painting-% point to the screen, accounting for object-fit: cover cropping;
 *  2. snap to a left / right column inside the 24px side margins (so columns never overlap);
 *  3. within a column, push notes apart using their measured heights, keeping them between the room header
 *     and the bottom nav;
 *  4. keep notes off the small notes painted on the fridge (moved around them; covered only as a last resort).
 */
const PAINTING = { w: 108, h: 197 }   // pixel kitchen (same composition and aspect as the 702x1280 painting)
const KEEP_CLEAR = [{ x1: 19, y1: 63, x2: 34, y2: 78 }]   // painted notes on the fridge, % of the painting
const MARGIN = 24, GAP = 12, PIN = 16   // px; PIN = how far a pin sticks out above its note (it may overlap the note above)

type Box = { left: number; top: number; w: number; h: number }
const hit = (a: Box, b: Box) => a.left < b.left + b.w && b.left < a.left + a.w && a.top < b.top + b.h && b.top < a.top + a.h

function layout(notes: { id: string; ax: number; ay: number; w: number; h: number }[], W: number, H: number, safeTop: number, safeBottom: number) {
  const scale = Math.max(W / PAINTING.w, H / PAINTING.h)            // object-fit: cover
  const pw = PAINTING.w * scale, ph = PAINTING.h * scale
  const offX = (pw - W) / 2, offY = (ph - H) / 2                      // object-position: center
  const toX = (pct: number) => (pct / 100) * pw - offX
  const toY = (pct: number) => (pct / 100) * ph - offY
  const clear: Box[] = KEEP_CLEAR.map((r) => ({ left: toX(r.x1), top: toY(r.y1), w: toX(r.x2) - toX(r.x1), h: toY(r.y2) - toY(r.y1) }))

  const placed: Record<string, Box> = {}
  for (const side of ['left', 'right'] as const) {
    const col = notes.filter((n) => (toX(n.ax) < W / 2) === (side === 'left')).map((n) => {
      const cx = side === 'left' ? Math.max(MARGIN + n.w / 2, Math.min(toX(n.ax), W / 2 - GAP / 2 - n.w / 2))
                                 : Math.min(W - MARGIN - n.w / 2, Math.max(toX(n.ax), W / 2 + GAP / 2 + n.w / 2))
      return { ...n, left: cx - n.w / 2, top: toY(n.ay) }
    }).sort((a, b) => a.top - b.top)
    // sweep down: no overlaps, below the header, and step over the painted fridge notes
    let floor = safeTop
    for (const n of col) {
      n.top = Math.max(n.top, floor)
      for (const c of clear) if (hit(n, c)) n.top = c.top + c.h + GAP
      floor = n.top + n.h + GAP
    }
    // sweep up: keep everything above the bottom nav
    let ceiling = safeBottom
    for (let i = col.length - 1; i >= 0; i--) {
      const n = col[i]
      if (n.top + n.h > ceiling) n.top = ceiling - n.h
      ceiling = n.top - GAP
    }
    // never above the room header (its buttons must stay tappable); if a column is simply too full, notes sit closer instead
    for (const n of col) n.top = Math.max(n.top, safeTop)
    for (const n of col) placed[n.id] = { left: n.left, top: n.top, w: n.w, h: n.h }
  }
  // last resort for a note still on the painted fridge notes: slide it sideways or above them if that's free
  for (const [id, b] of Object.entries(placed)) for (const c of clear) {
    if (!hit(b, c)) continue
    const others = Object.entries(placed).filter(([o]) => o !== id).map(([, o]) => o)
    const tries: Box[] = [
      { ...b, left: Math.min(W - MARGIN - b.w, c.left + c.w + GAP) },
      { ...b, top: c.top - GAP - b.h },
    ]
    const ok = tries.find((t) => t.top >= safeTop && t.top + t.h <= safeBottom && !others.some((o) => hit(t, o)) && !hit(t, c))
    if (ok) placed[id] = ok
  }
  return placed
}

const hasMouse = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

export default function PaintedKitchen({ room, items, onOpen }: { room: RoomDef; items: Item[]; onOpen: (id: string) => void }) {
  const reduce = useApp((s) => s.reduceMotion)
  const textScale = useApp((s) => s.textScale)
  const scene = useRef<HTMLDivElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const noteEls = useRef<Record<string, HTMLDivElement | null>>({})
  const [pos, setPos] = useState<Record<string, Box>>({})

  const relayout = useCallback(() => {
    const o = overlay.current; if (!o) return
    const frame = o.getBoundingClientRect()
    const head = document.querySelector('.room-head')?.getBoundingClientRect()
    const nav = document.querySelector('.bottomnav')?.getBoundingClientRect()
    const safeTop = (head ? head.bottom - frame.top : 0) + PIN + 4          // the pin sits just under the header
    const safeBottom = (nav ? nav.top - frame.top : frame.height) - 8
    const notes = items.flatMap((i) => {
      const slot = room.slots.find((s) => s.id === i.slotId), el = noteEls.current[i.id]
      return slot && el ? [{ id: i.id, ax: slot.x, ay: slot.y, w: el.offsetWidth, h: el.offsetHeight }] : []
    })
    setPos(layout(notes, frame.width, frame.height, safeTop, safeBottom))
  }, [items, room])

  useLayoutEffect(relayout, [relayout, textScale])
  useEffect(() => {
    const ro = new ResizeObserver(relayout)
    if (overlay.current) ro.observe(overlay.current)
    Object.values(noteEls.current).forEach((el) => el && ro.observe(el))
    document.fonts?.ready.then(relayout)
    return () => ro.disconnect()
  }, [relayout])

  // Desktop-only depth: the painting moves a little less than the notes. None on touch, none with reduceMotion.
  useEffect(() => {
    const el = scene.current
    if (!el || reduce || !hasMouse()) { el?.style.setProperty('--px', '0'); el?.style.setProperty('--py', '0'); return }
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
        el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [reduce])

  return (
    <div ref={scene} className="painted-kitchen">
      <div className="painting" role="img" aria-label="Hand-painted kitchen in golden-hour light">
        {reduce
          ? <img src="/assets/pixel/kitchen-pixel.png" alt="" aria-hidden="true" />
          : <video autoPlay muted loop playsInline poster="/assets/pixel/kitchen-pixel.png" aria-hidden="true">
              <source src="/assets/pixel/kitchen-pixel.webm" type="video/webm" />
              <source src="/assets/pixel/kitchen-pixel.mp4" type="video/mp4" />
            </video>}
        {/* LIGHT LAYER (later): sunlight streaks, public/assets/kitchen/light.png, goes here above the painting with
            mix-blend-mode: screen, e.g. <img className="painting-light" src="/assets/kitchen/light.png" alt="" aria-hidden="true" /> */}
        <div className="painting-scrim" aria-hidden="true" />
        <LensFlare />
      </div>
      <div ref={overlay} className="painting-notes">
        {items.map((i) => {
          const p = pos[i.id]
          return (
            <div key={i.id} ref={(el) => { noteEls.current[i.id] = el }} className="painting-note"
              style={p ? { left: p.left, top: p.top } : { visibility: 'hidden' }}>
              <StickyNote item={i} onOpen={() => onOpen(i.id)} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
