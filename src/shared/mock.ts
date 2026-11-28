import type { Item, User } from './types'

export const MOCK_USER: User = { name: 'Maya', hometown: 'Scarborough', yearFrom: 2003, yearTo: 2012 }

export const MOCK_ITEMS: Item[] = [
  { id: 'i1', type: 'experience', text: 'The jingle the ice cream truck played on our street, ~2008', roomId: 'kitchen', slotId: 'k1',
    status: 'lost', author: 'Maya', hometown: 'Scarborough', yearFrom: 2003, yearTo: 2012, altText: 'Faded cassette, lost',
    replies: [], rememberCount: 0 },
  { id: 'i2', type: 'object', text: 'Sour candy ropes in a long tube from the corner store', roomId: 'kitchen', slotId: 'k2',
    status: 'found', author: 'Maya', hometown: 'Scarborough', yearFrom: 2003, yearTo: 2012, altText: 'Sour candy tube, found',
    replies: [{ id: 'r1', itemId: 'i2', author: 'Frank', text: 'Lee’s Variety made those themselves.', verdict: 'thats-it' }],
    foundReplyId: 'r1', rememberCount: 18 },
  { id: 'i3', type: 'place', text: 'The arcade with the giant claw machine', roomId: 'living', slotId: 'l1',
    status: 'lost', author: 'Sam', hometown: 'Scarborough', yearFrom: 2005, yearTo: 2010, altText: 'Faded building, lost',
    replies: [], rememberCount: 2 },
]
