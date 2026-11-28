import { useState } from 'react'
import { useApp } from '../../shared/store'
import { ROOMS } from '../rooms/rooms'
import { rememberLabel } from '../../shared/format'
import { Pin, statusText } from './StickyNote'
import { isShared, type Item } from '../../shared/types'
import RememberForm from './RememberForm'
import Icon from '../../shared/Icon'

/** Shared memory: the memory, then everyone's "I remember this too" entries. No Found / That's it / Not quite. */
function SharedDetail({ item, mine }: { item: Item; mine: boolean }) {
  return (
    <>
      <h1 className="human">{item.text}</h1>
      <p>{statusText(item)} · Room: {ROOMS.find((r) => r.id === item.roomId)?.label}</p>
      <h2>I remember this too</h2>
      {item.replies.length === 0 && <p>No one has added theirs yet. People from {item.hometown} will see this.</p>}
      <ul className="remember-list">
        {item.replies.map((r) => (
          <li key={r.id} className="postit">
            <Pin />
            <span className="who">{r.author}{r.hometown ? ` · ${r.hometown}` : ''}{r.yearFrom && r.yearTo ? `, ${r.yearFrom}–${r.yearTo}` : ''}</span>
            <span className="human">{r.text}</span>
            {r.transcript && <div><small>Transcript: {r.transcript}</small></div>}
          </li>
        ))}
      </ul>
      {!mine && <RememberForm item={item} idPrefix="detail-remember" />}
    </>
  )
}

export default function ItemDetail() {
  const { items, itemId, user, go, confirmReply, rejectReply } = useApp()
  const [reported, setReported] = useState(false)
  const item = items.find((i) => i.id === itemId)
  if (!item) return <main><button onClick={() => go('room')}><Icon name="back" /> Back</button></main>
  const mine = item.author === user?.name
  return (
    <main>
      <button onClick={() => go('room')}><Icon name="back" /> Back</button>
      {isShared(item) ? <SharedDetail item={item} mine={mine} /> : <>
      <h1 className="human">{item.text}</h1>
      <p className="status-line">{item.status === 'found' ? <><Icon name="found" size={24} /> Found</> : 'Lost'} · {rememberLabel(item.rememberCount)} · Room: {ROOMS.find((r) => r.id === item.roomId)?.label}</p>
      <h2>Replies</h2>
      {item.replies.length === 0 && <p>No replies yet. People from {item.hometown} will see this.</p>}
      {item.replies.map((r) => (
        <div key={r.id} className="postit" style={{ marginBottom: 24 }}>
          <Pin />
          <strong>{r.author}</strong>: <span className="human">{r.text}</span>
          {r.transcript && <div><small>Transcript: {r.transcript}</small></div>}
          {mine && item.status === 'lost' && (
            <div className="row">
              <button className="primary" onClick={() => confirmReply(item.id, r.id)}><Icon name="found" /> That’s it</button>
              <button onClick={() => rejectReply(item.id, r.id)}>Not quite</button>
            </div>
          )}
          {r.verdict === 'not-quite' && <small>Not quite</small>}
        </div>
      ))}
      </>}
      <button onClick={() => setReported(true)} disabled={reported}>Report</button>
      <p role="status" className="confirm">{reported ? 'Reported. Thanks, we’ll take a look.' : ''}</p>
    </main>
  )
}
