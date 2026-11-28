import { useApp } from '../shared/store'
import { waitingFor } from '../shared/routing'
import Icon from '../shared/Icon'

const svg = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const
const AddIcon = () => <svg {...svg}><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></svg>

// Phone tab bar: icon on top, label below. Shown on the room, inbox and found screens.
export default function BottomNav() {
  const { screen, items, user, go } = useApp()
  const waiting = waitingFor(items, user).length
  return (
    <nav className="bottomnav" aria-label="Main">
      <button aria-current={screen === 'room' ? 'page' : undefined} onClick={() => go('room')}>
        <span className="tab-icon"><Icon name="home" size={30} /></span>Room
      </button>
      <button onClick={() => go('add')}>
        <span className="tab-icon"><AddIcon /></span>Add
      </button>
      <button aria-current={screen === 'inbox' ? 'page' : undefined} onClick={() => go('inbox')}>
        <span className="tab-icon"><Icon name="search" size={30} />{waiting > 0 && <span className="badge" aria-hidden="true">{waiting}</span>}</span>
        Were you there?{waiting > 0 && <span className="sr-only">, {waiting} waiting</span>}
      </button>
    </nav>
  )
}
