import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useApp } from '../../shared/store'
import { rememberLabel } from '../../shared/format'
import { cssVar, hasWebGL } from '../../shared/webgl'
import ErrorBoundary from '../../shared/ErrorBoundary'
import ItemModel3D from '../items/ItemModel3D'
import { FoundStamp, Pin, foundBy, tiltStyle } from '../items/StickyNote'
import Icon from '../../shared/Icon'

// Signature moment: the ghost becomes solid (skipped to the end when reduceMotion is on).
export default function Found() {
  const { items, itemId, go, reduceMotion } = useApp()
  const [thanked, setThanked] = useState(false)
  const item = items.find((i) => i.id === itemId)
  if (!item) return null
  const by = foundBy(item)
  return (
    <main>
      {hasWebGL() && (
        <ErrorBoundary fallback={() => null}>
          <div className="found-stage" aria-hidden="true">
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.55, 1.7], fov: 40 }} onCreated={({ camera }) => camera.lookAt(0, 0.3, 0)}>
              <ambientLight intensity={0.9} color={cssVar('--k-light', '#f4b762')} />
              <directionalLight position={[2, 3, 2]} intensity={1.2} color={cssVar('--k-light', '#f4b762')} />
              <group scale={1.6}><ItemModel3D type={item.type} found animateToFound /></group>
            </Canvas>
          </div>
        </ErrorBoundary>
      )}
      <div role="status"><h1 className="found-title"><Icon name="found" size={40} /> Found{by ? ` with ${by}` : ''}</h1></div>
      <div className={`postit paper-${item.type} found develop`} style={{ ...tiltStyle(item.id, reduceMotion), marginBottom: 16 }}>
        <Pin />
        <FoundStamp />
        <p className="human" style={{ margin: 0 }}>{item.text}</p>
      </div>
      {item.rememberCount > 0 && <p>{rememberLabel(item.rememberCount)}.</p>}
      <div className="row">
        <button className="primary" onClick={() => setThanked(true)} disabled={thanked}>Thank {by ?? 'them'}</button>
        <button onClick={() => go('room')}><Icon name="undo" /> Back to room</button>
      </div>
      <p role="status" className="confirm">{thanked ? `Thanks sent to ${by ?? 'them'}.` : ''}</p>
    </main>
  )
}
