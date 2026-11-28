import { useApp } from '../../shared/store'
import { ROOMS } from './rooms'
import type { RoomId } from '../../shared/types'

// One line about each room. Only the kitchen has its painting so far; the others are "Coming soon" previews.
const BLURB: Record<RoomId, string> = {
  kitchen: 'Food, recipes and family rituals',
  bedroom: 'Toys, posters and music',
  living: 'TV, games and family nights',
}

/** "Your rooms": every room is one full-width card button, each in its own palette colour so it stands out from
 *  the background. Bedroom and living room open the existing 2D preview rooms. */
export default function RoomPicker() {
  const { roomId, selectRoom } = useApp()
  return (
    <main>
      <h1 className="picker-title">Your rooms</h1>
      <ul className="room-cards">
        {ROOMS.map((r) => {
          const here = r.id === roomId
          return (
            <li key={r.id}>
              <button className={`room-card room-${r.id}${r.built ? '' : ' soon'}`} aria-current={here ? 'true' : undefined} onClick={() => selectRoom(r.id)}>
                {r.id === 'kitchen'
                  ? <img className="room-thumb" src="/assets/kitchen/kitchen.png" alt="" />
                  : <img className="room-thumb" src="/assets/background/background.jpg" alt="" />}
                
                <span className="room-card-text">
                  <span className="room-card-title">{r.label}</span>
                  <span className="room-card-blurb">{BLURB[r.id]}</span>
                  <span className="room-card-tags">
                    {!r.built && <span className="tag">Coming soon</span>}
                    {here && <span className="tag">You’re here</span>}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
