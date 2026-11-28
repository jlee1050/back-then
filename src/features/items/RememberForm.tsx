import { useState } from 'react'
import { useApp } from '../../shared/store'
import type { Item } from '../../shared/types'
import Icon from '../../shared/Icon'

/** "I remember this too" for shared memories: opens a short labelled text box; Add saves it as a reply
 *  (with the replier's hometown and years). Used on the detail screen and in the inbox. */
export default function RememberForm({ item, idPrefix }: { item: Item; idPrefix: string }) {
  const { user, addReply } = useApp()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [added, setAdded] = useState(false)
  if (!user) return null
  const id = `${idPrefix}-${item.id}`
  function add() {
    if (!user || !text.trim()) return
    addReply({ id: crypto.randomUUID(), itemId: item.id, author: user.name, text: text.trim(), hometown: user.hometown, yearFrom: user.yearFrom, yearTo: user.yearTo })
    setText(''); setOpen(false); setAdded(true)
  }
  return (
    <div className="remember">
      {!open && <button onClick={() => { setOpen(true); setAdded(false) }}>I remember this too</button>}
      {open && (
        <div className="remember-form">
          <label htmlFor={id}>Your version, in a line or two</label>
          <textarea id={id} className="human" rows={2} autoFocus value={text} onChange={(e) => setText(e.target.value)} />
          <div className="row">
            <button onClick={() => setOpen(false)}><Icon name="undo" /> Cancel</button>
            <button className="primary" onClick={add} disabled={!text.trim()}>Add</button>
          </div>
        </div>
      )}
      <p role="status" className="confirm">{added ? 'Added. Thanks for remembering.' : ''}</p>
    </div>
  )
}
