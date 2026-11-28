import { useState } from 'react'
import { useApp } from '../../shared/store'
import { ROOMS } from '../rooms/rooms'
import { TYPE_LABEL, type ItemType } from '../../shared/types'
import Icon from '../../shared/Icon'

export default function AddItem() {
  const { user, roomId, items, addItem, go, showToast } = useApp()
  const [mode, setMode] = useState<'lost' | 'shared'>('lost')
  const [type, setType] = useState<ItemType>('object')
  const [text, setText] = useState('')
  const room = ROOMS.find((r) => r.id === roomId)!
  const free = room.slots.find((s) => !items.some((i) => i.slotId === s.id))

  function post() {
    if (!user || !free || !text.trim()) return
    addItem({ id: crypto.randomUUID(), type, text, roomId, slotId: free.id, status: 'lost', author: user.name,
      hometown: user.hometown, yearFrom: user.yearFrom, yearTo: user.yearTo, replies: [], rememberCount: 0,
      ...(mode === 'shared' ? { mode, altText: `${TYPE_LABEL[type]} memory, shared` } : { altText: `Faded ${type}, lost` }) })
    showToast(`Posted. People from ${user.hometown} will see this.`)
    go('room')
  }
  return (
    <main className="add-screen">
      <fieldset className="mode-toggle">
        <legend className="sr-only">Kind of sticky note</legend>
        <input type="radio" id="mode-lost" name="note-mode" value="lost" checked={mode === 'lost'} onChange={() => setMode('lost')} />
        <label htmlFor="mode-lost">Help me remember</label>
        <input type="radio" id="mode-shared" name="note-mode" value="shared" checked={mode === 'shared'} onChange={() => setMode('shared')} />
        <label htmlFor="mode-shared">Share a memory</label>
      </fieldset>
      <h1>{mode === 'shared' ? 'What do you want to share?' : 'What can’t you remember?'}</h1>
      {/* Clues that travel with the note */}
      <ul className="chips" aria-label="This note will include">
        <li className="chip">in the {room.label}</li>
        {user && <li className="chip">{user.hometown}</li>}
        {user && <li className="chip">{user.yearFrom}–{user.yearTo}</li>}
      </ul>
      <div className="row" role="group" aria-label="Type">
        {(Object.keys(TYPE_LABEL) as ItemType[]).map((t) => (
          <button key={t} aria-pressed={type === t} className={type === t ? 'primary' : ''} onClick={() => setType(t)}>{TYPE_LABEL[t]}</button>
        ))}
      </div>
      <div className="field-group">
        <label htmlFor="add-text">Describe it in a sentence</label>
        <textarea id="add-text" className="human" value={text} onChange={(e) => setText(e.target.value)} style={{ width: '100%' }} />
      </div>
      {/* TODO(B): tap-to-start / tap-to-stop recorder (NOT hold-to-talk) + live captions + editable transcript */}
      <button disabled><Icon name="mic" /> Record by voice (coming soon)</button>
      <p><small>Public places only. Don’t include home addresses or private names.</small></p>
      {!free && <p>This room is full. Try another room.</p>}
      <div className="row"><button onClick={() => go('room')}><Icon name="undo" /> Cancel</button><button className="primary" onClick={post} disabled={!free || !text.trim()}>Post</button></div>
    </main>
  )
}
