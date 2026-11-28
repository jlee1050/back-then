import type { Item } from '../../shared/types'
import { TYPE_LABEL } from '../../shared/types'
import { useApp } from '../../shared/store'
import { FoundStamp, Pin, StatusIcon, TypeIcon, noteLabel, statusText, tiltStyle } from './StickyNote'

// 2D item (room fallback + list view): ghost (lost) or filled block (found) + attached sticky note.
// Status = word + icon, never colour alone. The 3D room uses ItemModel3D + StickyNote instead.
export default function ItemSprite({ item, onOpen }: { item: Item; onOpen: () => void }) {
  const reduce = useApp((s) => s.reduceMotion)
  const found = item.status === 'found'
  return (
    <button className="sprite" onClick={onOpen} aria-label={noteLabel(item)}>
      <div className={found ? 'solid' : 'ghost'} style={{ height: 40 }} aria-hidden="true" />
      <div className={`postit paper-${item.type}${found ? ' found' : ''}`} style={tiltStyle(item.id, reduce)}>
        <Pin />
        <span className="note-type"><TypeIcon type={item.type} /> {TYPE_LABEL[item.type]}{found && <FoundStamp />}</span>
        <div className="human clamp3">{item.text}</div>
        <span className="note-status"><StatusIcon item={item} /> {statusText(item)}</span>
      </div>
    </button>
  )
}
