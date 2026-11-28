import type { Item, User } from './types'
import { isShared } from './types'

const norm = (s: string) => s.trim().toLowerCase()

// Routing rule: same hometown AND overlapping years, never your own posts.
const routedTo = (i: Item, u: User) => i.author !== u.name && norm(i.hometown) === norm(u.hometown) && i.yearFrom <= u.yearTo && i.yearTo >= u.yearFrom

/** Lost items that need help (also the bottom-nav badge count). */
export function waitingFor(items: Item[], u: User | null) {
  if (!u) return []
  return items.filter((i) => !isShared(i) && i.status === 'lost' && routedTo(i, u))
}

/** Shared memories from the neighbourhood ("I remember this too"). */
export function sharedFor(items: Item[], u: User | null) {
  if (!u) return []
  return items.filter((i) => isShared(i) && routedTo(i, u))
}
