import type { RoomDef } from '../../shared/types'

// Slots are fixed positions. Zones are left undefined for the MVP; add `zone: 'window' | 'shelf' | 'radio'` later.
export const ROOMS: RoomDef[] = [
  { id: 'kitchen', label: 'Kitchen', color: '#e0a458', built: true, slots: [
    { id: 'k1', roomId: 'kitchen', x: 2, y: 2 }, { id: 'k2', roomId: 'kitchen', x: 52, y: 2 },
    { id: 'k3', roomId: 'kitchen', x: 2, y: 35 }, { id: 'k4', roomId: 'kitchen', x: 52, y: 35 },
    { id: 'k5', roomId: 'kitchen', x: 2, y: 68 }, { id: 'k6', roomId: 'kitchen', x: 52, y: 68 } ] },
  { id: 'bedroom', label: 'Bedroom', color: '#8fa8d8', built: false, slots: [
    { id: 'b1', roomId: 'bedroom', x: 15, y: 20 }, { id: 'b2', roomId: 'bedroom', x: 60, y: 40 } ] },
  { id: 'living', label: 'Living room', color: '#c98f8f', built: false, slots: [
    { id: 'l1', roomId: 'living', x: 20, y: 30 }, { id: 'l2', roomId: 'living', x: 65, y: 55 } ] },
]
