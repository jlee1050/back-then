import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { useMemo, useRef, type MutableRefObject } from 'react'
import { Vector3 } from 'three'
import type { Item, RoomDef } from '../../shared/types'
import { useApp } from '../../shared/store'
import { cssVar } from '../../shared/webgl'
import ItemModel3D from '../items/ItemModel3D'
import StickyNote from '../items/StickyNote'

type V3 = [number, number, number]

// Warm palette, read from tokens.css so the designer can retune it in one place.
function readPalette() {
  const v = cssVar
  return {
    floor: v('--k-floor', '#2a3338'), wall: v('--k-wall', '#704446'), wallSide: v('--k-wall-side', '#704446'),
    trim: v('--k-trim', '#2b212e'), cupboard: v('--k-cupboard', '#595944'), counter: v('--k-counter', '#fbf3e4'),
    counterTop: v('--k-counter-top', '#fbf3e4'), fridge: v('--k-fridge', '#fbf3e4'), radio: v('--k-radio', '#dc775d'),
    sky: v('--k-sky', '#2a3338'), street: v('--k-street', '#2b212e'), building1: v('--k-building-1', '#595944'),
    building2: v('--k-building-2', '#704446'), fog: v('--k-fog', '#2b212e'), light: v('--k-light', '#f4b762'),
    label: v('--m-label', '#fbf3e4'),
  }
}
type Palette = ReturnType<typeof readPalette>

function Box({ size, pos, color, rot }: { size: V3; pos: V3; color: string; rot?: V3 }) {
  return <mesh position={pos} rotation={rot}><boxGeometry args={size} /><meshStandardMaterial color={color} flatShading /></mesh>
}
function Cyl({ args, pos, color, rot }: { args: [number, number, number, number]; pos: V3; color: string; rot?: V3 }) {
  return <mesh position={pos} rotation={rot}><cylinderGeometry args={args} /><meshStandardMaterial color={color} flatShading /></mesh>
}

// Fixed cozy 3/4 camera with a few degrees of mouse parallax (off when reduceMotion is on). No orbit controls.
const BASE_CAM = new Vector3(1.9, 2.5, 5.3)
const LOOK_AT = new Vector3(0.2, 1.95, -2.2)
function CameraRig() {
  const reduce = useApp((s) => s.reduceMotion)
  const target = useMemo(() => new Vector3(), [])
  useFrame(({ camera, pointer }, dt) => {
    target.set(BASE_CAM.x + (reduce ? 0 : pointer.x * 0.35), BASE_CAM.y + (reduce ? 0 : pointer.y * 0.2), BASE_CAM.z)
    if (reduce) camera.position.copy(target)
    else camera.position.lerp(target, Math.min(1, dt * 3))
    camera.lookAt(LOOK_AT)
  })
  return null
}

function Kitchen({ c }: { c: Palette }) {
  return (
    <group>
      {/* floor */}
      <Box size={[7.2, 0.1, 5.8]} pos={[0, -0.05, 0.3]} color={c.floor} />
      {/* back wall, built around a window opening (x -2.4..0, y 1.5..2.9) */}
      <Box size={[1.1, 3.6, 0.15]} pos={[-2.95, 1.8, -2.575]} color={c.wall} />
      <Box size={[3.5, 3.6, 0.15]} pos={[1.75, 1.8, -2.575]} color={c.wall} />
      <Box size={[2.4, 1.5, 0.15]} pos={[-1.2, 0.75, -2.575]} color={c.wall} />
      <Box size={[2.4, 0.7, 0.15]} pos={[-1.2, 3.25, -2.575]} color={c.wall} />
      {/* upper wall band above the window, so the room has no empty top */}
      <Box size={[7.2, 1.4, 0.15]} pos={[0, 4.3, -2.575]} color={c.wall} />
      {/* side wall */}
      <Box size={[0.15, 5.0, 5.8]} pos={[-3.575, 2.5, 0.25]} color={c.wallSide} />
      {/* window frame + sill + mullions */}
      <Box size={[2.7, 0.08, 0.32]} pos={[-1.2, 1.5, -2.44]} color={c.trim} />
      <Box size={[2.6, 0.08, 0.2]} pos={[-1.2, 2.92, -2.5]} color={c.trim} />
      <Box size={[0.08, 1.42, 0.2]} pos={[-2.42, 2.2, -2.5]} color={c.trim} />
      <Box size={[0.08, 1.42, 0.2]} pos={[0.02, 2.2, -2.5]} color={c.trim} />
      <Box size={[0.05, 1.4, 0.05]} pos={[-1.2, 2.2, -2.575]} color={c.trim} />
      <Box size={[2.4, 0.05, 0.05]} pos={[-1.2, 2.2, -2.575]} color={c.trim} />
      {/* the street outside */}
      <Box size={[30, 0.1, 12]} pos={[-3, -0.06, -9]} color={c.street} />
      <mesh position={[-3, 5, -14]}><planeGeometry args={[40, 20]} /><meshBasicMaterial color={c.sky} fog={false} /></mesh>
      <Box size={[1.6, 2.4, 1.2]} pos={[-4.2, 1.2, -6.5]} color={c.building1} />
      <Box size={[1.3, 3.2, 1.2]} pos={[-2.4, 1.6, -7.0]} color={c.building2} />
      <Box size={[1.8, 1.8, 1.2]} pos={[-0.6, 0.9, -6.2]} color={c.building1} />
      <Box size={[1.2, 2.8, 1.0]} pos={[-6.0, 1.4, -7.5]} color={c.building2} />
      {/* fridge */}
      <Box size={[0.9, 2.0, 0.8]} pos={[-2.95, 1.0, -2.05]} color={c.fridge} />
      <Box size={[0.92, 0.02, 0.82]} pos={[-2.95, 1.35, -2.05]} color={c.trim} />
      <Box size={[0.04, 0.4, 0.04]} pos={[-2.6, 1.65, -1.63]} color={c.trim} />
      <Box size={[0.04, 0.5, 0.04]} pos={[-2.6, 0.95, -1.63]} color={c.trim} />
      {/* counter */}
      <Box size={[3.2, 0.95, 0.7]} pos={[1.8, 0.475, -2.15]} color={c.counter} />
      <Box size={[3.3, 0.08, 0.78]} pos={[1.8, 0.99, -2.13]} color={c.counterTop} />
      {[1.0, 1.8, 2.6].map((x) => <Box key={x} size={[0.02, 0.7, 0.01]} pos={[x, 0.5, -1.795]} color={c.trim} />)}
      {/* open shelves + cupboard */}
      <Box size={[1.5, 0.06, 0.35]} pos={[0.95, 2.5, -2.33]} color={c.cupboard} />
      <Box size={[1.5, 0.06, 0.35]} pos={[0.95, 3.15, -2.33]} color={c.cupboard} />
      <Box size={[1.4, 0.9, 0.4]} pos={[2.6, 2.75, -2.3]} color={c.cupboard} />
      <Box size={[0.02, 0.8, 0.01]} pos={[2.6, 2.75, -2.095]} color={c.trim} />
      <Cyl args={[0.1, 0.1, 0.25, 8]} pos={[1.5, 2.655, -2.3]} color={c.label} />
      {/* radio */}
      <Box size={[0.6, 0.36, 0.25]} pos={[2.4, 1.21, -2.2]} color={c.radio} />
      <Cyl args={[0.11, 0.11, 0.02, 12]} pos={[2.25, 1.21, -2.07]} rot={[Math.PI / 2, 0, 0]} color={c.trim} />
      <Box size={[0.14, 0.08, 0.02]} pos={[2.55, 1.25, -2.07]} color={c.label} />
      <Cyl args={[0.01, 0.01, 0.6, 4]} pos={[2.6, 1.6, -2.25]} rot={[0, 0, -0.5]} color={c.trim} />
    </group>
  )
}

/** Low-poly kitchen. The canvas is aria-hidden; the sticky-note buttons are portalled into a
 *  separate (not hidden) overlay so keyboard and screen-reader users can still reach them. */
export default function KitchenScene3D({ room, items, onOpen }: { room: RoomDef; items: Item[]; onOpen: (id: string) => void }) {
  const notes = useRef<HTMLDivElement>(null!)
  const c = useMemo(readPalette, [])
  return (
    <div style={{ position: 'relative', height: 560, borderRadius: 12, overflow: 'hidden' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
        <Canvas dpr={[1, 1.5]} camera={{ position: BASE_CAM.toArray() as V3, fov: 50 }}>
          <color attach="background" args={[c.fog]} />
          <fog attach="fog" args={[c.fog, 11, 26]} />
          <ambientLight intensity={1.5} color={c.light} />
          <directionalLight position={[4, 6, 5]} intensity={1.8} color={c.light} />
          <CameraRig />
          <Kitchen c={c} />
          {items.map((i) => {
            const pos = room.slots.find((s) => s.id === i.slotId)?.pos3d
            if (!pos) return null
            return (
              <group key={i.id} position={pos}>
                <ItemModel3D type={i.type} found={i.status === 'found'} />
                <Html portal={notes as MutableRefObject<HTMLElement>} position={[0, -0.04, 0]} zIndexRange={[20, 0]}>
                  <div className="note-anchor"><StickyNote item={i} onOpen={() => onOpen(i.id)} /></div>
                </Html>
              </group>
            )
          })}
        </Canvas>
      </div>
      <div ref={notes} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
    </div>
  )
}
