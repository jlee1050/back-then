import { useApp } from '../../shared/store'
import { TYPE_LABEL } from '../../shared/types'
import { ROOMS } from '../rooms/rooms'
import { waitingFor } from '../../shared/routing'
import { Pin, TypeIcon, tiltStyle } from '../items/StickyNote'

// Routing rule lives in shared/routing.ts (also used for the bottom-nav badge).
export default function Inbox() {
  const { items, user, go, remember, reduceMotion } = useApp()
  const mine = user!
  const list = waitingFor(items, mine)
  return (
    <main>
      <button onClick={() => go('room')}>Back</button>
      <h1>Were you there?</h1>
      {list.length === 0 && (
        <div className="empty">
          <p>Nothing waiting from {mine.hometown} right now. Check back soon.</p>
          <button className="primary" onClick={() => go('add')}>Add your own memory</button>
        </div>
      )}
      {list.map((i) => (
        <div key={i.id} className={`postit paper-${i.type}`} style={{ ...tiltStyle(i.id, reduceMotion), marginBottom: 28 }}>
          <Pin />
          <span className="note-type"><TypeIcon type={i.type} /> {TYPE_LABEL[i.type]} · in the {ROOMS.find((r) => r.id === i.roomId)?.label}</span>
          <div className="human">{i.text}</div>
          <div className="row"><button className="primary" onClick={() => go('answer', i.id)}>I know this</button><button onClick={() => remember(i.id)}>I remember this too</button></div>
        </div>
      ))}
    </main>
  )
}
