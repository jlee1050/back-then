import type { Item, User } from './types'

const norm = (s: string) => s.trim().toLowerCase()

// Routing rule: same hometown AND overlapping years, never your own posts, only lost items.
export function waitingFor(items: Item[], u: User | null) {
  if (!u) return []
  return items.filter((i) => i.status === 'lost' && i.author !== u.name && norm(i.hometown) === norm(u.hometown)
    && i.yearFrom <= u.yearTo && i.yearTo >= u.yearFrom)
}
