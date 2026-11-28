import { useApp } from '../shared/store'
import { waitingFor } from '../shared/routing'

// Shown on the room, inbox and found screens.
export default function BottomNav() {
  const { screen, items, user, go } = useApp()
  const waiting = waitingFor(items, user).length
  return (
    <nav className="bottomnav" aria-label="Main">
      <button aria-current={screen === 'room' ? 'page' : undefined} onClick={() => go('room')}>Room</button>
      <button className="primary" onClick={() => go('add')}><span aria-hidden="true">+</span> Add</button>
      <button aria-current={screen === 'inbox' ? 'page' : undefined} onClick={() => go('inbox')}>
        Were you there?
        {waiting > 0 && <><span className="badge" aria-hidden="true">{waiting}</span><span className="sr-only">, {waiting} waiting</span></>}
      </button>
    </nav>
  )
}
