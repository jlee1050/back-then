import type { Item, User } from './types'

export const MOCK_USER: User = { name: 'Maya', hometown: 'Scarborough', yearFrom: 2008, yearTo: 2026 }
export const FRANK: User = { name: 'Frank', hometown: 'Scarborough', yearFrom: 1992, yearTo: 2016 }

export const MOCK_ITEMS: Item[] = [
  { id: 'i1', type: 'experience', text: 'The jingle the ice cream truck played on our street, ~2012', roomId: 'kitchen', slotId: 'k5',
    status: 'lost', author: 'Maya', hometown: 'Scarborough', yearFrom: 2003, yearTo: 2012, altText: 'Faded cassette, lost',
    replies: [], rememberCount: 6 },
  { id: 'i2', type: 'object', text: 'Sour candy ropes in a long tube from the corner store', roomId: 'kitchen', slotId: 'k3',
    status: 'found', author: 'Maya', hometown: 'Scarborough', yearFrom: 2003, yearTo: 2012, altText: 'Sour candy tube, found',
    replies: [{ id: 'r1', itemId: 'i2', author: 'Frank', text: 'That was Lee’s Variety on Sheppard. Mr. Lee made those himself. He stopped when he retired in 2016.',
      transcript: 'That was Lee’s Variety on Sheppard. Mr. Lee made those himself. He stopped when he retired in 2016.', verdict: 'thats-it' }],
    foundReplyId: 'r1', rememberCount: 18 },
  { id: 'i3', type: 'place', text: 'The arcade with the giant claw machine', roomId: 'living', slotId: 'l1',
    status: 'lost', author: 'Sam', hometown: 'Scarborough', yearFrom: 2005, yearTo: 2010, altText: 'Faded building, lost',
    replies: [], rememberCount: 2 },
]
