import { useFrame } from '@react-three/fiber'
import { Edges } from '@react-three/drei'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { BoxGeometry, Color, ConeGeometry, CylinderGeometry, MeshStandardMaterial, type Group } from 'three'
import type { ItemType } from '../../shared/types'
import { useApp } from '../../shared/store'
import { cssVar } from '../../shared/webgl'

type V3 = [number, number, number]
type Part =
  | { geo: 'box'; args: ConstructorParameters<typeof BoxGeometry>; pos: V3; rot?: V3; color: string }
  | { geo: 'cone'; args: ConstructorParameters<typeof ConeGeometry>; pos: V3; rot?: V3; color: string }
  | { geo: 'cyl'; args: ConstructorParameters<typeof CylinderGeometry>; pos: V3; rot?: V3; color: string }

// Low-poly silhouettes built from primitives. Origin = bottom centre, so the model sits on its slot.
function partsFor(type: ItemType): Part[] {
  const c = (n: string, f: string) => cssVar(n, f)
  if (type === 'place') return [
    { geo: 'box', args: [0.42, 0.32, 0.4], pos: [0, 0.16, 0], color: c('--m-house', '#f4b762') },
    { geo: 'cone', args: [0.36, 0.26, 4], pos: [0, 0.45, 0], rot: [0, Math.PI / 4, 0], color: c('--m-roof', '#dc775d') },
    { geo: 'box', args: [0.1, 0.16, 0.02], pos: [0, 0.08, 0.205], color: c('--m-roof', '#dc775d') },
  ]
  if (type === 'object') return [
    { geo: 'box', args: [0.42, 0.3, 0.3], pos: [0, 0.15, 0], color: c('--m-box', '#ee9a54') },
    { geo: 'box', args: [0.44, 0.06, 0.32], pos: [0, 0.22, 0], color: c('--m-tape', '#fbf3e4') },
  ]
  return [
    { geo: 'box', args: [0.5, 0.32, 0.08], pos: [0, 0.16, 0], color: c('--m-cassette', '#dc775d') },
    { geo: 'box', args: [0.4, 0.1, 0.01], pos: [0, 0.25, 0.045], color: c('--m-label', '#fbf3e4') },
    { geo: 'cyl', args: [0.055, 0.055, 0.02, 10], pos: [-0.12, 0.13, 0.045], rot: [Math.PI / 2, 0, 0], color: c('--m-reel', '#2b212e') },
    { geo: 'cyl', args: [0.055, 0.055, 0.02, 10], pos: [0.12, 0.13, 0.045], rot: [Math.PI / 2, 0, 0], color: c('--m-reel', '#2b212e') },
  ]
}

const DURATION = 1.2

/** Lost = transparent desaturated "ghost" with outline. Found = solid colour.
 *  animateToFound plays ghost → solid once (skipped when reduceMotion is on). */
export default function ItemModel3D({ type, found, animateToFound = false }: { type: ItemType; found: boolean; animateToFound?: boolean }) {
  const reduce = useApp((s) => s.reduceMotion)
  const group = useRef<Group>(null)
  const parts = useMemo(() => partsFor(type), [type])
  // Ghosts fade toward cream (not grey) so they stay readable against the dark brick walls.
  const ghostTone = useMemo(() => new Color(cssVar('--m-ghost', '#fbf3e4')), [])
  const mats = useMemo(() => parts.map((p) => {
    const full = new Color(p.color)
    const ghost = full.clone().lerp(ghostTone, 0.7)
    return { full, ghost, mat: new MeshStandardMaterial({ color: ghost, flatShading: true, transparent: true }) }
  }), [parts, ghostTone])
  useEffect(() => () => mats.forEach((m) => m.mat.dispose()), [mats])

  const startAt = animateToFound ? (reduce ? 1 : 0) : found ? 1 : 0
  const progress = useRef(startAt)
  const [solid, setSolid] = useState(startAt >= 1)

  const apply = (p: number) => {
    for (const m of mats) {
      m.mat.color.lerpColors(m.ghost, m.full, p)
      m.mat.opacity = 0.3 + 0.7 * p
      m.mat.depthWrite = p > 0.9
    }
    if (group.current) group.current.scale.setScalar(animateToFound ? 1 + 0.18 * Math.sin(Math.PI * p) : 1)
  }

  // Reset when the inputs change (e.g. an item becomes found, or reduce motion is toggled mid-animation).
  useLayoutEffect(() => {
    progress.current = startAt
    setSolid(startAt >= 1)
    apply(startAt)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startAt, mats])

  useFrame((_, dt) => {
    if (!animateToFound || progress.current >= 1) return
    progress.current = Math.min(1, progress.current + dt / DURATION)
    apply(progress.current)
    if (progress.current >= 1) setSolid(true)
  })

  return (
    <group ref={group}>
      {parts.map((p, i) => (
        <mesh key={i} position={p.pos} rotation={p.rot} material={mats[i].mat}>
          {p.geo === 'box' && <boxGeometry args={p.args} />}
          {p.geo === 'cone' && <coneGeometry args={p.args} />}
          {p.geo === 'cyl' && <cylinderGeometry args={p.args} />}
          {!solid && <Edges color={ghostTone} />}
        </mesh>
      ))}
    </group>
  )
}
