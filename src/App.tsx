import { useApp } from './shared/store'
import Setup from './features/community/Setup'
import RoomSelect3D from './features/rooms/RoomSelect3D'
import RoomView from './features/rooms/RoomView'
import AddItem from './features/items/AddItem'
import ItemDetail from './features/items/ItemDetail'
import Inbox from './features/community/Inbox'
import Answer from './features/community/Answer'
import Found from './features/community/Found'
import ErrorBoundary from './shared/ErrorBoundary'
import TopBar from './shell/TopBar'
import BottomNav from './shell/BottomNav'
import Toast from './shell/Toast'
import FilmMood from './shared/FilmMood'

// One screen at a time, driven by the store. No router needed for the demo.
export default function App() {
  const screen = useApp((s) => s.screen)
  const scale = useApp((s) => s.textScale)
  const reduce = useApp((s) => s.reduceMotion)
  const withNav = screen === 'room' || screen === 'inbox' || screen === 'found'
  return (
    <ErrorBoundary fallback={(e) => (
      <div className="device"><div className="app"><h1>Something broke on this screen</h1><pre style={{ whiteSpace: 'pre-wrap' }}>{e.message}</pre>
        <button onClick={() => useApp.getState().go('setup')}>Back to start</button></div></div>
    )}>
    <div className="device">
    <div className={`app${withNav ? ' has-nav' : ''}${reduce ? ' reduce-motion' : ''}`} style={{ fontSize: `${scale * 18}px` }}>
      <FilmMood />
      <TopBar />
      {screen === 'setup' && <Setup />}
      {screen === 'select' && <RoomSelect3D />}
      {screen === 'room' && <RoomView />}
      {screen === 'add' && <AddItem />}
      {screen === 'detail' && <ItemDetail />}
      {screen === 'inbox' && <Inbox />}
      {screen === 'answer' && <Answer />}
      {screen === 'found' && <Found />}
      {withNav && <BottomNav />}
      <Toast />
    </div>
    </div>
    </ErrorBoundary>
  )
}
