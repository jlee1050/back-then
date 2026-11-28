// SHARED CONTRACT. Change only via PR reviewed by all three owners.
export type RoomId = 'kitchen' | 'bedroom' | 'living'
export type ItemType = 'place' | 'object' | 'experience'
export type ItemStatus = 'lost' | 'found'
// Zones are NOT enforced in the MVP. Later: set Slot.zone and filter slots by item type.
export type Zone = 'window' | 'shelf' | 'radio'

export interface User { name: string; hometown: string; yearFrom: number; yearTo: number }

export interface Slot {
  id: string; roomId: RoomId; x: number; y: number; zone?: Zone // x,y in % of room art (2D view)
  pos3d?: [number, number, number]                             // where the item's 3D model sits in the room scene
  note3d?: [number, number, number]                            // where its sticky note is pinned (top centre); defaults to just below the model
}

export interface RoomDef { id: RoomId; label: string; color: string; built: boolean; slots: Slot[] }

export interface Reply {
  id: string; itemId: string; author: string
  text: string
  audioUrl?: string
  transcript?: string          // every voice note must have an editable transcript
  verdict?: 'thats-it' | 'not-quite'
  hometown?: string; yearFrom?: number; yearTo?: number   // copied from the replier when they add a reply
}

export interface Item {
  id: string; type: ItemType; text: string
  roomId: RoomId; slotId: string   // the room is a clue shown to answerers
  status: ItemStatus
  author: string; hometown: string; yearFrom: number; yearTo: number
  altText: string                  // e.g. "Faded cereal box, lost"
  replies: Reply[]
  foundReplyId?: string            // asker picks ONE; others use rememberCount
  rememberCount: number
  // 'lost' (default when missing): a question others help solve. 'shared': a memory the author DOES remember;
  // never becomes Found, never uses That's it / Not quite; replies are "I remember this too" entries.
  // (status stays 'lost' for shared items; always check isShared() first.)
  mode?: 'lost' | 'shared'
}

export const isShared = (i: Pick<Item, 'mode'>) => i.mode === 'shared'

export const TYPE_LABEL: Record<ItemType, string> = { place: 'Place', object: 'Object', experience: 'Experience' }
