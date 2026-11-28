import type { RoomDef } from '../../shared/types'

/** 3D kitchen camera + canvas, tuned for a portrait phone (375-430px wide). Keep these and the slots below in sync.
 *  Phone layout: models sit on the furniture (pos3d); notes are pinned in a 2-column x 3-row grid (note3d)
 *  so they never overlap at Default text size. Rows: top = above the shelves, middle = window, bottom = by the counter. */
export const KITCHEN_VIEW = {
  height: 630,                                     // canvas height in px
  camera: [0.4, 2.7, 11.4] as [number, number, number],
  lookAt: [0, 1.5, -2.3] as [number, number, number],
  fov: 53.2,                                       // keep px-per-unit when changing height: tan(fov/2) scales with height
}

// Slots are fixed positions. Zones are left undefined for the MVP; add `zone: 'window' | 'shelf' | 'radio'` later.
export const ROOMS: RoomDef[] = [
  { id: 'kitchen', label: 'Kitchen', color: '#704446', built: true, slots: [
    // pos3d: k1-k2 on the window sill (places), k3-k4 on the shelves (objects), k5-k6 by the radio (experiences). Not enforced yet.
    // note3d: the note grid (left column x -1.75, right column x 1.75).
    { id: 'k1', roomId: 'kitchen', x: 2, y: 2, pos3d: [-1.8, 1.54, -2.38], note3d: [-1.75, 3.0, -2.3] },
    { id: 'k2', roomId: 'kitchen', x: 52, y: 2, pos3d: [-0.6, 1.54, -2.38], note3d: [1.75, 3.0, -2.3] },
    { id: 'k3', roomId: 'kitchen', x: 2, y: 35, pos3d: [0.45, 2.53, -2.3], note3d: [-1.75, 7.5, -2.3] },
    { id: 'k4', roomId: 'kitchen', x: 52, y: 35, pos3d: [1.25, 3.18, -2.3], note3d: [1.75, 7.5, -2.3] },
    { id: 'k5', roomId: 'kitchen', x: 2, y: 68, pos3d: [1.6, 1.03, -2.0], note3d: [-1.75, -1.3, -2.3] },
    { id: 'k6', roomId: 'kitchen', x: 52, y: 68, pos3d: [2.95, 1.03, -2.0], note3d: [1.75, -1.3, -2.3] } ] },
  { id: 'bedroom', label: 'Bedroom', color: '#2a3338', built: false, slots: [
    { id: 'b1', roomId: 'bedroom', x: 15, y: 20 }, { id: 'b2', roomId: 'bedroom', x: 60, y: 40 } ] },
  { id: 'living', label: 'Living room', color: '#595944', built: false, slots: [
    { id: 'l1', roomId: 'living', x: 20, y: 30 }, { id: 'l2', roomId: 'living', x: 65, y: 55 } ] },
]
