import { useApp } from '../../shared/store'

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
      <p>{item.rememberCount} people remember this too.</p>
      <div className="row"><button className="primary" onClick={() => alert('Shared (demo)')}>Send to a friend</button><button onClick={() => go('room')}>Back to room</button></div>
    </main>
  )
}
