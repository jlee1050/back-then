import { useApp } from '../../shared/store'
import { ROOMS } from './rooms'
import ItemSprite from '../items/ItemSprite'
import KitchenScene3D from './KitchenScene3D'
import ErrorBoundary from '../../shared/ErrorBoundary'
import { hasWebGL } from '../../shared/webgl'
import { LensFlare } from '../../shared/FilmMood'

// Demo user switcher and settings live in the top bar; Add / Were you there? live in the bottom nav.
export default function RoomView() {
  const { roomId, items, listView, go, setPrefs } = useApp()
  const room = ROOMS.find((r) => r.id === roomId)!
  const here = items.filter((i) => i.roomId === roomId)
  const show3D = room.id === 'kitchen' && hasWebGL()
  return (
    <main>
      <div className="row room-head">
        <button onClick={() => go('select')}>Rooms</button>
        <h1>{room.label}{room.built ? '' : ' (preview)'}</h1>
        <button onClick={() => setPrefs({ listView: !listView })} aria-pressed={listView}>List view</button>
      </div>
      {here.length === 0 && (
        <div className="empty">
          <p>No memories in the {room.label.toLowerCase()} yet. What can’t you quite remember?</p>
          <button className="primary" onClick={() => go('add')}>Add a memory</button>
        </div>
      )}
      {listView ? (
        here.length > 0 && <ul className="note-list">{here.map((i) => <li key={i.id}><ItemSprite item={i} onOpen={() => go('detail', i.id)} /></li>)}</ul>
      ) : show3D ? (
        // 3D kitchen; falls back to the 2D room if WebGL errors.
        <ErrorBoundary fallback={() => renderRoom2D()}><KitchenScene3D room={room} items={here} onOpen={(id) => go('detail', id)} /></ErrorBoundary>
      ) : renderRoom2D()}
    </main>
  )

  // 2D room: preview rooms, no WebGL, or 3D error. Items are absolutely positioned on slots (x,y in %).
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
