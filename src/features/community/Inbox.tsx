import { useApp } from '../../shared/store'
import { TYPE_LABEL } from '../../shared/types'
import { ROOMS } from '../rooms/rooms'

// Routing rule: same hometown AND overlapping years, never your own posts, only lost items.
export default function Inbox() {
  const { items, user, go, remember } = useApp()
  const mine = user!
  const list = items.filter((i) => i.status === 'lost' && i.author !== mine.name && i.hometown.trim().toLowerCase() === mine.hometown.trim().toLowerCase()
    && i.yearFrom <= mine.yearTo && i.yearTo >= mine.yearFrom)
  return (
    <main>
      <button onClick={() => go('room')}>Back</button>
      <h1>Were you there?</h1>
      {list.length === 0 && <p>Nothing from {mine.hometown} right now. Check back soon.</p>}
      {list.map((i) => (
        <div key={i.id} className="postit" style={{ marginBottom: 8 }}>
          <small>{TYPE_LABEL[i.type]} · {ROOMS.find((r) => r.id === i.roomId)?.label}</small><div className="human">{i.text}</div>
          <div className="row"><button className="primary" onClick={() => go('answer', i.id)}>I know this</button><button onClick={() => remember(i.id)}>I remember this too</button></div>
        </div>
      ))}
    </main>
  )
}
