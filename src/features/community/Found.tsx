import { useApp } from '../../shared/store'
import { rememberLabel } from '../../shared/format'

// Signature moment. TODO(C+B): ghost-to-object animation, skipped when reduceMotion is on.
export default function Found() {
  const { items, itemId, go } = useApp()
  const item = items.find((i) => i.id === itemId)
  if (!item) return null
  const by = item.replies.find((r) => r.id === item.foundReplyId)?.author
  return (
    <main role="status">
      <h1>✓ Found{by ? ` with ${by}` : ''}</h1>
      <div className="postit found human">{item.text}</div>
      {item.rememberCount > 0 && <p>{rememberLabel(item.rememberCount)}.</p>}
      <div className="row"><button className="primary" onClick={() => alert('Shared (demo)')}>Send to a friend</button><button onClick={() => go('room')}>Back to room</button></div>
    </main>
  )
}
