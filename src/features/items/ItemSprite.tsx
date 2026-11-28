import type { Item } from '../../shared/types'
import { TYPE_LABEL } from '../../shared/types'
import { replyLabel } from '../../shared/format'

// Ghost (lost) or filled object (found) + attached post-it. Status = word + icon, never colour alone.
// TODO(B): swap the placeholder box for the low-poly silhouette per type; add the ghost-to-object animation
//          (respect useApp().reduceMotion by jumping straight to the final state).
export default function ItemSprite({ item, onOpen }: { item: Item; onOpen: () => void }) {
  const found = item.status === 'found'
  return (
    <button onClick={onOpen} aria-label={`${item.altText}. ${TYPE_LABEL[item.type]}: ${item.text}`} style={{ textAlign: 'left', width: '100%' }}>
      <div className={found ? '' : 'ghost'} style={{ height: 40 }} aria-hidden="true" />
      <div className={`postit ${found ? 'found' : ''}`}>
        <small>{TYPE_LABEL[item.type]}</small>
        <div className="human clamp3">{item.text}</div>
        <small>{found ? '✓ Found' : item.replies.length ? replyLabel(item.replies.length) : 'Lost'}</small>
      </div>
    </button>
  )
}
