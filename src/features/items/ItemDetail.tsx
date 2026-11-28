import { useState } from 'react'
import { useApp } from '../../shared/store'
import { ROOMS } from '../rooms/rooms'
import { rememberLabel } from '../../shared/format'
import { Pin } from './StickyNote'

export default function ItemDetail() {
  const { items, itemId, user, go, confirmReply, rejectReply } = useApp()
  const [reported, setReported] = useState(false)
  const item = items.find((i) => i.id === itemId)
  if (!item) return <main><button onClick={() => go('room')}>Back</button></main>
  const mine = item.author === user?.name
  return (
    <main>
      <button onClick={() => go('room')}>Back</button>
      <h1 className="human">{item.text}</h1>
      <p>{item.status === 'found' ? '✓ Found' : 'Lost'} · {rememberLabel(item.rememberCount)} · Room: {ROOMS.find((r) => r.id === item.roomId)?.label}</p>
      <h2>Replies</h2>
      {item.replies.length === 0 && <p>No replies yet. People from {item.hometown} will see this.</p>}
      {item.replies.map((r) => (
        <div key={r.id} className="postit" style={{ marginBottom: 20 }}>
          <Pin />
          <strong>{r.author}</strong>: <span className="human">{r.text}</span>
          {r.transcript && <div><small>Transcript: {r.transcript}</small></div>}
          {mine && item.status === 'lost' && (
            <div className="row">
              <button className="primary" onClick={() => confirmReply(item.id, r.id)}>That’s it</button>
              <button onClick={() => rejectReply(item.id, r.id)}>Not quite</button>
            </div>
          )}
          {r.verdict === 'not-quite' && <small>Not quite</small>}
        </div>
      ))}
      <button onClick={() => setReported(true)} disabled={reported}>Report</button>
      <p role="status" className="confirm">{reported ? 'Reported. Thanks, we’ll take a look.' : ''}</p>
    </main>
  )
}
