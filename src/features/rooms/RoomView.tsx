import { useApp } from '../../shared/store'
import { ROOMS } from './rooms'
import ItemSprite from '../items/ItemSprite'

export default function RoomView() {
  const { roomId, items, listView, go, setPrefs } = useApp()
  const room = ROOMS.find((r) => r.id === roomId)!
  const here = items.filter((i) => i.roomId === roomId)
  return (
    <main>
      <div className="row"><button onClick={() => go('select')}>Rooms</button><h1 style={{ margin: 0 }}>{room.label}</h1></div>
      <div className="row">
        <button onClick={() => setPrefs({ listView: !listView })} aria-pressed={listView}>List view</button>
        <button className="primary" onClick={() => go('add')}>Add a memory</button>
        <button onClick={() => go('inbox')}>Were you there?</button>
      </div>
      {listView ? (
        <ul>{here.map((i) => <li key={i.id}><ItemSprite item={i} onOpen={() => go('detail', i.id)} /></li>)}</ul>
      ) : (
        // TODO(A): replace with the illustrated room art. Items are absolutely positioned on slots (x,y in %).
        <div style={{ position: 'relative', height: 420, background: room.color, borderRadius: 12 }}>
          {here.map((i) => {
            const s = room.slots.find((x) => x.id === i.slotId)
            return s ? <div key={i.id} style={{ position: 'absolute', left: `${s.x}%`, top: `${s.y}%`, width: '28%' }}>
              <ItemSprite item={i} onOpen={() => go('detail', i.id)} /></div> : null
          })}
        </div>
      )}
    </main>
  )
}
