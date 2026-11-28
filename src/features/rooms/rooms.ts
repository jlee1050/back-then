import type { RoomDef } from '../../shared/types'

// Slots are fixed positions. Zones are left undefined for the MVP; add `zone: 'window' | 'shelf' | 'radio'` later.
export const ROOMS: RoomDef[] = [
  { id: 'kitchen', label: 'Kitchen', color: '#704446', built: true, slots: [
    // pos3d: k1-k2 on the window sill (places), k3-k4 on the shelves (objects), k5-k6 by the radio (experiences). Not enforced yet.
    { id: 'k1', roomId: 'kitchen', x: 2, y: 2, pos3d: [-1.8, 1.54, -2.38] }, { id: 'k2', roomId: 'kitchen', x: 52, y: 2, pos3d: [-0.6, 1.54, -2.38] },
    { id: 'k3', roomId: 'kitchen', x: 2, y: 35, pos3d: [0.45, 2.53, -2.3] }, { id: 'k4', roomId: 'kitchen', x: 52, y: 35, pos3d: [1.25, 3.18, -2.3] },
    { id: 'k5', roomId: 'kitchen', x: 2, y: 68, pos3d: [1.6, 1.03, -2.0] }, { id: 'k6', roomId: 'kitchen', x: 52, y: 68, pos3d: [2.95, 1.03, -2.0] } ] },
  { id: 'bedroom', label: 'Bedroom', color: '#2a3338', built: false, slots: [
    { id: 'b1', roomId: 'bedroom', x: 15, y: 20 }, { id: 'b2', roomId: 'bedroom', x: 60, y: 40 } ] },
  { id: 'living', label: 'Living room', color: '#595944', built: false, slots: [
    { id: 'l1', roomId: 'living', x: 20, y: 30 }, { id: 'l2', roomId: 'living', x: 65, y: 55 } ] },
]
