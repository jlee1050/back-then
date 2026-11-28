import { useApp } from '../../shared/store'
import { ROOMS } from './rooms'
import ItemSprite from '../items/ItemSprite'
import PaintedKitchen from './PaintedKitchen'
import { LensFlare } from '../../shared/FilmMood'
import Icon from '../../shared/Icon'

// Demo user switcher and settings live in the top bar; Add / Were you there? live in the bottom nav.
export default function RoomView() {
  const { roomId, items, listView, go, setPrefs } = useApp()
  const room = ROOMS.find((r) => r.id === roomId)!
  const here = items.filter((i) => i.roomId === roomId)
  const painted = room.id === 'kitchen'
  return (
    <main className={painted && !listView ? 'over-painting' : undefined}>
      <div className="row room-head">
        <button onClick={() => go('select')}>Rooms</button>
        <h1>{room.label}{room.built ? '' : ' (preview)'}</h1>
        <button onClick={() => setPrefs({ listView: !listView })} aria-pressed={listView} aria-label="List view"><Icon name="view" size={22} /> List</button>
      </div>
      {here.length === 0 && (
        <div className="empty">
          <p>No memories in the {room.label.toLowerCase()} yet. What can’t you quite remember?</p>
          <button className="primary" onClick={() => go('add')}>Add a memory</button>
        </div>
      )}
      {listView ? (
        here.length > 0 && <ul className="note-list">{here.map((i) => <li key={i.id}><ItemSprite item={i} onOpen={() => go('detail', i.id)} /></li>)}</ul>
      ) : painted ? (
        // Hand-painted animated kitchen fills the screen behind the UI; notes are real buttons over it.
        <PaintedKitchen room={room} items={here} onOpen={(id) => go('detail', id)} />
      ) : renderRoom2D()}
    </main>
  )

  // 2D room: preview rooms (bedroom, living room). Items are absolutely positioned on slots (x,y in %).
  function renderRoom2D() {
    return (
        <div style={{ position: 'relative', height: 660, background: room.color, borderRadius: 12, overflow: 'hidden' }}>
          <LensFlare />
          {here.map((i) => {
            const s = room.slots.find((x) => x.id === i.slotId)
            return s ? <div key={i.id} style={{ position: 'absolute', left: `min(${s.x}%, 52%)`, top: `${s.y}%`, width: '46%' }}>
              <ItemSprite item={i} onOpen={() => go('detail', i.id)} /></div> : null
          })}
        </div>
    )
  }
}
