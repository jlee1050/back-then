import { useState } from 'react'
import { useApp } from '../../shared/store'
import { TYPE_LABEL } from '../../shared/types'
import { ROOMS } from '../rooms/rooms'
import { Pin, TypeIcon } from '../items/StickyNote'
import Icon from '../../shared/Icon'

export default function Answer() {
  const { items, itemId, user, addReply, go } = useApp()
  const [text, setText] = useState('')
  const item = items.find((i) => i.id === itemId)
  if (!item || !user) return null
  return (
    <main>
      <button onClick={() => go('inbox')}><Icon name="back" /> Back</button>
      <h1>Help {item.author} remember</h1>
      {/* Context: the memory, its type and room */}
      <div className={`postit paper-${item.type}`} style={{ marginBottom: 16 }}>
        <Pin />
        <span className="note-type"><TypeIcon type={item.type} /> {TYPE_LABEL[item.type]} · in the {ROOMS.find((r) => r.id === item.roomId)?.label}</span>
        <p className="human" style={{ margin: '4px 0 0' }}>{item.text}</p>
      </div>
      <label htmlFor="answer-text">What do you remember?</label>
      <textarea id="answer-text" className="human" value={text} onChange={(e) => setText(e.target.value)} style={{ width: '100%' }} />
      {/* TODO(C): tap-to-record with live captions, editable transcript */}
      <div className="row">
        <button disabled><Icon name="mic" /> Answer by voice (coming soon)</button>
        <button className="primary" onClick={() => { addReply({ id: crypto.randomUUID(), itemId: item.id, author: user.name, text, hometown: user.hometown, yearFrom: user.yearFrom, yearTo: user.yearTo }); go('inbox') }} disabled={!text.trim()}><Icon name="answer" /> Send</button>
      </div>
    </main>
  )
}
