import type { Item } from '../../shared/types'
import { TYPE_LABEL } from '../../shared/types'
import { useApp } from '../../shared/store'
import { isShared } from '../../shared/types'
import { FoundStamp, Pin, StatusIcon, TypeIcon, noteLabel, statusText, tiltStyle } from './StickyNote'

// 2D item (room fallback + list view): sticky note whose type icon is faded (lost) or solid (found).
// Status = word + icon, never colour alone. The 3D room uses ItemModel3D + StickyNote instead.
export default function ItemSprite({ item, onOpen }: { item: Item; onOpen: () => void }) {
  const reduce = useApp((s) => s.reduceMotion)
  const found = item.status === 'found'
  return (
    <button className="sprite" onClick={onOpen} aria-label={noteLabel(item)}>
      <div className={`postit paper-${item.type}${found ? ' found' : ''}`} style={tiltStyle(item.id, reduce)}>
        <Pin />
        <span className="note-type"><span className={`item-mark ${found || isShared(item) ? 'is-found' : 'is-lost'}`} aria-hidden="true"><TypeIcon type={item.type} /></span> {TYPE_LABEL[item.type]}{found && <FoundStamp />}</span>
        <div className="human clamp3">{item.text}</div>
        <span className="note-status"><StatusIcon item={item} /> {statusText(item)}</span>
      </div>
    </button>
  )
}
