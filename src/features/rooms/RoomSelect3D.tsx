import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { useRef, useState } from 'react'
import type { Group } from 'three'
import { ROOMS } from './rooms'
import { useApp } from '../../shared/store'
import type { RoomDef } from '../../shared/types'
import ErrorBoundary from '../../shared/ErrorBoundary'

function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

// Low-poly dollhouse block. Tap/click enters the room; the hover lift is a mouse-only extra.
function RoomBlock({ room, index }: { room: RoomDef; index: number }) {
  const ref = useRef<Group>(null)
  const [hover, setHover] = useState(false)
  const reduce = useApp((s) => s.reduceMotion)
  const selectRoom = useApp((s) => s.selectRoom)

  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    const target = hover ? 1.1 : 1
    const next = reduce ? target : g.scale.x + (target - g.scale.x) * Math.min(1, dt * 8)
    g.scale.setScalar(next)
  })

  return (
    <group ref={ref} position={[(index - 1) * 3.2, 0, 0]}
      onPointerOver={(e) => { if (e.pointerType === 'mouse') setHover(true) }} onPointerOut={() => setHover(false)} onClick={() => selectRoom(room.id)}>
      <mesh><boxGeometry args={[2.6, 2.2, 2.2]} /><meshStandardMaterial color={room.color} flatShading /></mesh>
      <mesh position={[0, 1.6, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[2.2, 1.1, 4]} /><meshStandardMaterial color="#dc775d" flatShading /></mesh>
      <Html center position={[0, -1.7, 0]}><span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{room.label}</span></Html>
    </group>
  )
}

export default function RoomSelect3D() {
  const selectRoom = useApp((s) => s.selectRoom)
  return (
    <main>
      <h1>Where do you want to start?</h1>
      {/* If WebGL is unavailable or the scene errors, the buttons below still work. */}
      {hasWebGL() && (
        <ErrorBoundary fallback={() => null}>
          <div style={{ height: 320 }} aria-hidden="true">
            <Canvas camera={{ position: [0, 1.5, 9], fov: 40 }}>
              <ambientLight intensity={0.7} /><directionalLight position={[4, 6, 5]} intensity={1.1} />
              {ROOMS.map((r, i) => <RoomBlock key={r.id} room={r} index={i} />)}
            </Canvas>
          </div>
        </ErrorBoundary>
      )}
      {/* Accessible equivalent of the 3D scene: keyboard and screen-reader friendly */}
      <ul className="row" style={{ listStyle: 'none', padding: 0 }}>
        {ROOMS.map((r) => (
          <li key={r.id}><button onClick={() => selectRoom(r.id)}>{r.label}{r.built ? '' : ' (preview)'}</button></li>
        ))}
      </ul>
    </main>
  )
}
