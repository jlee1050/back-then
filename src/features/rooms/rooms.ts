import type { RoomDef } from '../../shared/types'

// Slots are fixed positions. Zones are left undefined for the MVP; add `zone: 'window' | 'shelf' | 'radio'` later.
export const ROOMS: RoomDef[] = [
  { id: 'kitchen', label: 'Kitchen', color: '#704446', built: true, slots: [
    // Kitchen x, y = where the note's pin goes, in % of the painting (public/assets/kitchen/kitchen.png, 702x1280).
    // PaintedKitchen maps these to the screen (cover crop), snaps notes to two columns and nudges them so they don't
    // overlap. Zones (not enforced yet): k1-k2 window (places), k3-k4 upper cupboards (objects), k5-k6 fridge (experiences).
    { id: 'k1', roomId: 'kitchen', x: 80, y: 30 }, { id: 'k2', roomId: 'kitchen', x: 80, y: 50 },
    { id: 'k3', roomId: 'kitchen', x: 32, y: 24 }, { id: 'k4', roomId: 'kitchen', x: 55, y: 22 },
    { id: 'k5', roomId: 'kitchen', x: 20, y: 52 }, { id: 'k6', roomId: 'kitchen', x: 22, y: 80 } ] },
  { id: 'bedroom', label: 'Bedroom', color: '#2a3338', built: false, slots: [
    { id: 'b1', roomId: 'bedroom', x: 15, y: 20 }, { id: 'b2', roomId: 'bedroom', x: 60, y: 40 } ] },
  { id: 'living', label: 'Living room', color: '#595944', built: false, slots: [
    { id: 'l1', roomId: 'living', x: 20, y: 30 }, { id: 'l2', roomId: 'living', x: 65, y: 55 } ] },
]
