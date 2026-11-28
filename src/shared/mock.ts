import type { Item, User } from './types'

// Demo personas: two people from the same Seoul neighbourhood, both now in Ontario.
// Juyeon Lee, 20 (asker), and Kang Mi-sook, 63 (the one who helps). Minho, 24, is a neighbour.
export const JUYEON: User = { name: 'Juyeon', hometown: 'Seongnae-dong', yearFrom: 2006, yearTo: 2018 }
export const MISOOK: User = { name: 'Mi-sook', hometown: 'Seongnae-dong', yearFrom: 1988, yearTo: 2015 }
export const MOCK_USER = JUYEON

export const MOCK_ITEMS: Item[] = [
  // The demo memory: Juyeon can't remember it; Mi-sook answers; Juyeon taps "That's it" -> "Found with Mi-sook".
  { id: 'i1', type: 'object', text: 'Sticky red strawberry candy from the stationery shop by the school gate, ~2012', roomId: 'kitchen', slotId: 'k3',
    status: 'lost', author: 'Juyeon', hometown: 'Seongnae-dong', yearFrom: 2006, yearTo: 2018, altText: 'Faded candy, lost',
    replies: [], rememberCount: 6 },
  { id: 'i4', mode: 'shared', type: 'experience', text: 'Summer nights playing gonggi on the apartment steps', roomId: 'kitchen', slotId: 'k5',
    status: 'lost', author: 'Juyeon', hometown: 'Seongnae-dong', yearFrom: 2006, yearTo: 2018, altText: 'Gonggi memory, shared',
    replies: [
      { id: 'r2', itemId: 'i4', author: 'Mi-sook', text: 'My grandkids played there every evening until the street lights came on.', hometown: 'Seongnae-dong', yearFrom: 1988, yearTo: 2015 },
    ], rememberCount: 0 },
  { id: 'i3', type: 'place', text: 'The arcade upstairs from the bakery with the giant claw machine', roomId: 'living', slotId: 'l1',
    status: 'lost', author: 'Minho', hometown: 'Seongnae-dong', yearFrom: 2003, yearTo: 2015, altText: 'Faded building, lost',
    replies: [], rememberCount: 2 },
]
