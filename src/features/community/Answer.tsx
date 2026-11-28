import { useState } from 'react'
import { useApp } from '../../shared/store'

export default function Answer() {
  const { items, itemId, user, addReply, go } = useApp()
  const [text, setText] = useState('')
  const item = items.find((i) => i.id === itemId)
  if (!item || !user) return null
  return (
    <main>
      <button onClick={() => go('inbox')}>Back</button>
      <h1 className="human">{item.text}</h1>
      <label htmlFor="answer-text">What do you remember?</label>
      <textarea id="answer-text" className="human" value={text} onChange={(e) => setText(e.target.value)} style={{ width: '100%' }} />
      {/* TODO(C): tap-to-record with live captions, editable transcript */}
      <button className="primary" onClick={() => { addReply({ id: crypto.randomUUID(), itemId: item.id, author: user.name, text }); go('inbox') }} disabled={!text.trim()}>Send</button>
    </main>
  )
}
