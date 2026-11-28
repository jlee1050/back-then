import { useState } from 'react'
import { useApp } from '../../shared/store'
import { ROOMS } from '../rooms/rooms'
import { TYPE_LABEL, type ItemType } from '../../shared/types'

export default function AddItem() {
  const { user, roomId, items, addItem, go } = useApp()
  const [type, setType] = useState<ItemType>('object')
  const [text, setText] = useState('')
  const room = ROOMS.find((r) => r.id === roomId)!
  const free = room.slots.find((s) => !items.some((i) => i.slotId === s.id))

  function post() {
    if (!user || !free || !text.trim()) return
    addItem({ id: crypto.randomUUID(), type, text, roomId, slotId: free.id, status: 'lost', author: user.name,
      hometown: user.hometown, yearFrom: user.yearFrom, yearTo: user.yearTo, altText: `Faded ${type}, lost`, replies: [], rememberCount: 0 })
    go('room')
  }
  return (
    <main>
      <h1>What can’t you remember?</h1>
      <div className="row" role="group" aria-label="Type">
        {(Object.keys(TYPE_LABEL) as ItemType[]).map((t) => (
          <button key={t} aria-pressed={type === t} className={type === t ? 'primary' : ''} onClick={() => setType(t)}>{TYPE_LABEL[t]}</button>
        ))}
      </div>
      <label htmlFor="add-text">Describe it in a sentence</label>
      <textarea id="add-text" className="human" value={text} onChange={(e) => setText(e.target.value)} style={{ width: '100%' }} />
      {/* TODO(B): tap-to-start / tap-to-stop recorder (NOT hold-to-talk) + live captions + editable transcript */}
      <button disabled>Record by voice (coming)</button>
      <p><small>Public places only. Don’t include home addresses or private names.</small></p>
      <div className="row"><button onClick={() => go('room')}>Cancel</button><button className="primary" onClick={post} disabled={!free || !text.trim()}>Post</button></div>
    </main>
  )
}
