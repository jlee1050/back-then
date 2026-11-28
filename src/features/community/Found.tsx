import { useState } from 'react'
import { useApp } from '../../shared/store'
import { rememberLabel } from '../../shared/format'
import { FoundStamp, Pin, foundBy, tiltStyle } from '../items/StickyNote'
import Icon from '../../shared/Icon'

// Signature moment: the found note develops into full colour (skipped when reduceMotion is on).
export default function Found() {
  const { items, itemId, go, reduceMotion } = useApp()
  const [thanked, setThanked] = useState(false)
  const item = items.find((i) => i.id === itemId)
  if (!item) return null
  const by = foundBy(item)
  return (
    <main>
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
