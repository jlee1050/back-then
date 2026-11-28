import { useApp } from '../../shared/store'
import { ROOMS } from './rooms'
import ItemSprite from '../items/ItemSprite'
import { FRANK, MOCK_USER } from '../../shared/mock'
import KitchenScene3D from './KitchenScene3D'
import ErrorBoundary from '../../shared/ErrorBoundary'
import { hasWebGL } from '../../shared/webgl'

export default function RoomView() {
  const { roomId, items, listView, user, textScale, reduceMotion, go, setPrefs, switchUser } = useApp()
  const room = ROOMS.find((r) => r.id === roomId)!
  const here = items.filter((i) => i.roomId === roomId)
  const show3D = room.id === 'kitchen' && hasWebGL()
  return (
    <main>
      <div className="row" role="group" aria-label="Demo user">
        <small>Demo: viewing as</small>
        <button aria-pressed={user?.name === MOCK_USER.name} className={user?.name === MOCK_USER.name ? 'primary' : ''} onClick={() => switchUser(MOCK_USER)}>Maya</button>
        <button aria-pressed={user?.name === FRANK.name} className={user?.name === FRANK.name ? 'primary' : ''} onClick={() => switchUser(FRANK)}>Frank</button>
      </div>
      <div className="row"><button onClick={() => go('select')}>Rooms</button><h1 style={{ margin: 0 }}>{room.label}{room.built ? '' : ' (preview)'}</h1></div>
      <div className="row">
        <button onClick={() => setPrefs({ listView: !listView })} aria-pressed={listView}>List view</button>
        <button className="primary" onClick={() => go('add')}>Add a memory</button>
        <button onClick={() => go('inbox')}>Were you there?</button>
      </div>
      <div className="row">
        <label htmlFor="pref-text-size">Text size</label>
          <select id="pref-text-size" value={textScale} onChange={(e) => setPrefs({ textScale: Number(e.target.value) as 1 | 1.25 | 1.5 })}>
            <option value={1}>Default</option>
            <option value={1.25}>Large</option>
            <option value={1.5}>Extra large</option>
          </select>
        <input id="pref-reduce-motion" type="checkbox" checked={reduceMotion} onChange={(e) => setPrefs({ reduceMotion: e.target.checked })} />
        <label htmlFor="pref-reduce-motion">Reduce motion</label>
      </div>
      {listView ? (
        <ul>{here.map((i) => <li key={i.id}><ItemSprite item={i} onOpen={() => go('detail', i.id)} /></li>)}</ul>
      ) : show3D ? (
        // 3D kitchen; falls back to the 2D room if WebGL errors.
        <ErrorBoundary fallback={() => renderRoom2D()}><KitchenScene3D room={room} items={here} onOpen={(id) => go('detail', id)} /></ErrorBoundary>
      ) : renderRoom2D()}
    </main>
  )

  // 2D room: preview rooms, no WebGL, or 3D error. Items are absolutely positioned on slots (x,y in %).
  function renderRoom2D() {
    return (
        <div style={{ position: 'relative', height: 660, background: room.color, borderRadius: 12 }}>
          {here.map((i) => {
            const s = room.slots.find((x) => x.id === i.slotId)
            return s ? <div key={i.id} style={{ position: 'absolute', left: `min(${s.x}%, 52%)`, top: `${s.y}%`, width: '46%' }}>
              <ItemSprite item={i} onOpen={() => go('detail', i.id)} /></div> : null
          })}
        </div>
    )
  }
}
