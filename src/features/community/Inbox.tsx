import { useApp } from '../../shared/store'
import { TYPE_LABEL } from '../../shared/types'
import { ROOMS } from '../rooms/rooms'
import { sharedFor, waitingFor } from '../../shared/routing'
import { Pin, StatusIcon, TypeIcon, statusText, tiltStyle } from '../items/StickyNote'
import RememberForm from '../items/RememberForm'
import Icon from '../../shared/Icon'

// Routing rule lives in shared/routing.ts (also used for the bottom-nav badge).
export default function Inbox() {
  const { items, user, go, remember, reduceMotion } = useApp()
  const mine = user!
  const list = waitingFor(items, mine)
  const shared = sharedFor(items, mine)
  return (
    <main className="inbox">
      <button onClick={() => go('room')}><Icon name="back" /> Back</button>
      <h1>Were you there?</h1>
      {list.length === 0 && (
        <div className="empty">
          <p>Nothing waiting from {mine.hometown} right now. Check back soon.</p>
          <button className="primary" onClick={() => go('add')}>Add your own memory</button>
        </div>
      )}
      {list.map((i) => (
        <div key={i.id} className={`postit paper-${i.type}`} style={{ ...tiltStyle(i.id, reduceMotion), marginBottom: 32 }}>
          <Pin />
          <span className="note-type"><TypeIcon type={i.type} /> {TYPE_LABEL[i.type]} · in the {ROOMS.find((r) => r.id === i.roomId)?.label}</span>
          <div className="human">{i.text}</div>
          <div className="row"><button className="primary" onClick={() => go('answer', i.id)}><Icon name="answer" /> I know this</button><button onClick={() => remember(i.id)}>I remember this too</button></div>
        </div>
      ))}
      {shared.length > 0 && <>
        <h2 className="section-title">Shared from your neighbourhood</h2>
        {shared.map((i) => (
          <div key={i.id} className={`postit paper-${i.type}`} style={{ ...tiltStyle(i.id, reduceMotion), marginBottom: 32 }}>
            <Pin />
            <span className="note-type"><TypeIcon type={i.type} /> {TYPE_LABEL[i.type]} · in the {ROOMS.find((r) => r.id === i.roomId)?.label}</span>
            <div className="human">{i.text}</div>
            <span className="note-status"><StatusIcon item={i} /> {statusText(i)} · from {i.author}</span>
            <RememberForm item={i} idPrefix="inbox-remember" />
          </div>
        ))}
      </>}
    </main>
  )
}
