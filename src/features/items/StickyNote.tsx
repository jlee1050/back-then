import type { CSSProperties } from 'react'
import type { Item, ItemType } from '../../shared/types'
import { TYPE_LABEL } from '../../shared/types'
import { replyLabel, sharedLabel } from '../../shared/format'
import { isShared } from '../../shared/types'
import { useApp } from '../../shared/store'
import Icon from '../../shared/Icon'

export const foundBy = (item: Item) => item.replies.find((r) => r.id === item.foundReplyId)?.author

/** Status as words (always paired with an icon in the UI, never colour alone). */
export function statusText(item: Item) {
  if (isShared(item)) return sharedLabel(item.replies.length)
  if (item.status === 'found') { const by = foundBy(item); return `Found${by ? ` with ${by}` : ''}` }
  return item.replies.length ? replyLabel(item.replies.length) : 'Lost'
}

export function TypeIcon({ type }: { type: ItemType }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, 'aria-hidden': true } as const
  if (type === 'place') return <Icon name="place" size={24} />   // hand-drawn; Object/Experience keep their SVGs for now
  if (type === 'object') return <svg {...common}><path d="M3 8l9-4 9 4v9l-9 4-9-4z" /><path d="M3 8l9 4 9-4M12 12v9" /></svg>
  return <svg {...common}><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="8" cy="12" r="2" /><circle cx="16" cy="12" r="2" /><path d="M7 18l2-3h6l2 3" /></svg>
}

export function StatusIcon({ item }: { item: Item }) {
  if (item.status === 'found') return <Icon name="found" size={24} />
  const common = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, 'aria-hidden': true } as const
  if (isShared(item)) return <svg {...common}><path d="M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20z" /></svg>
  if (item.replies.length) return <svg {...common}><path d="M4 5h16v11H9l-5 4z" /></svg>
  return <svg {...common}><circle cx="12" cy="12" r="8" strokeDasharray="3 3" /></svg>
}

export const noteLabel = (item: Item) => `${item.altText}. ${TYPE_LABEL[item.type]}: ${item.text}. ${statusText(item)}.`

/** Small, stable "hand-stuck" rotation in degrees (-2.5..2.5) derived from the id. 0 when reduceMotion is on. */
export function tiltFor(id: string, reduce: boolean) {
  if (reduce) return 0
  let h = 0
  for (let k = 0; k < id.length; k++) h = (h * 31 + id.charCodeAt(k)) | 0
  return ((Math.abs(h) % 51) - 25) / 10
}
export const tiltStyle = (id: string, reduce: boolean) => ({ '--tilt': `${tiltFor(id, reduce)}deg` }) as CSSProperties

/** Hand-drawn push pin at the top of every sticky note. Decorative only. */
export const Pin = () => <img className="pin" src="/assets/pin.png" alt="" aria-hidden="true" />

/** Decorative "✓ FOUND" stamp; the status is also in text, so it's hidden from screen readers. */
export const FoundStamp = () => <span className="stamp" aria-hidden="true">✓ FOUND</span>

/** The sticky note as a real button. Full text lives in the aria-label; the visible text is clamped. */
export default function StickyNote({ item, onOpen }: { item: Item; onOpen: () => void }) {
  const reduce = useApp((s) => s.reduceMotion)
  const found = item.status === 'found'
  return (
    <button className={`note paper-${item.type}${found ? ' found' : ''}`} style={tiltStyle(item.id, reduce)} onClick={onOpen} aria-label={noteLabel(item)}>
      <Pin />
      <span className="note-type"><TypeIcon type={item.type} /> {TYPE_LABEL[item.type]}{found && <FoundStamp />}</span>
      <span className="note-text human clamp2">{item.text}</span>
      <span className="note-status"><StatusIcon item={item} /> {statusText(item)}</span>
    </button>
  )
}
