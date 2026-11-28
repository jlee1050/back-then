import { useApp } from '../../shared/store'

// Routing rule: same hometown AND overlapping years, never your own posts, only lost items.
export default function Inbox() {
  const { items, user, go } = useApp()
  const mine = user!
  const list = items.filter((i) => i.status === 'lost' && i.author !== mine.name && i.hometown === mine.hometown
    && i.yearFrom <= mine.yearTo && i.yearTo >= mine.yearFrom)
  return (
    <main>
      <button onClick={() => go('room')}>Back</button>
      <h1>Were you there?</h1>
      {list.length === 0 && <p>Nothing from {mine.hometown} right now. Check back soon.</p>}
      {list.map((i) => (
        <div key={i.id} className="postit human" style={{ marginBottom: 8 }}>
          <small>{i.type} · {i.roomId}</small><div>{i.text}</div>
          <div className="row"><button className="primary" onClick={() => go('answer', i.id)}>I know this</button><button>I remember this too</button></div>
        </div>
      ))}
    </main>
  )
}
