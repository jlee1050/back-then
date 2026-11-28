import { create } from 'zustand'
import type { Item, Reply, RoomId, User } from './types'
import { MOCK_ITEMS, MOCK_USER } from './mock'

export type Screen = 'setup' | 'select' | 'room' | 'add' | 'detail' | 'inbox' | 'answer' | 'found'

interface AppState {
  screen: Screen; roomId: RoomId; itemId: string | null
  user: User | null; items: Item[]
  // accessibility prefs
  reduceMotion: boolean; textScale: 1 | 1.25 | 1.5; listView: boolean
  toast: string | null
  go: (s: Screen, itemId?: string | null) => void
  selectRoom: (r: RoomId) => void
  setUser: (u: User) => void
  addItem: (i: Item) => void
  addReply: (r: Reply) => void
  confirmReply: (itemId: string, replyId: string) => void   // "That's it"
  rejectReply: (itemId: string, replyId: string) => void    // "Not quite"
  remember: (itemId: string) => void
  switchUser: (u: User) => void
  showToast: (msg: string | null) => void
  setPrefs: (p: Partial<Pick<AppState, 'reduceMotion' | 'textScale' | 'listView'>>) => void
}

export const useApp = create<AppState>((set) => ({
  screen: 'setup', roomId: 'kitchen', itemId: null,
  user: MOCK_USER, items: MOCK_ITEMS,
  reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  textScale: 1, listView: false, toast: null,
  go: (screen, itemId) => set((s) => ({ screen, itemId: itemId === undefined ? s.itemId : itemId })),
  selectRoom: (roomId) => set({ roomId, screen: 'room' }),
  setUser: (user) => set({ user }),
  addItem: (i) => set((s) => ({ items: [...s.items, i] })),
  addReply: (r) => set((s) => ({ items: s.items.map((i) => (i.id === r.itemId ? { ...i, replies: [...i.replies, r] } : i)) })),
  confirmReply: (itemId, replyId) => set((s) => ({
    screen: 'found', itemId,
    items: s.items.map((i) => i.id !== itemId ? i : {
      ...i, status: 'found', foundReplyId: replyId,
      replies: i.replies.map((r) => (r.id === replyId ? { ...r, verdict: 'thats-it' } : r)),
    }),
  })),
  rejectReply: (itemId, replyId) => set((s) => ({
    items: s.items.map((i) => i.id !== itemId ? i : {
      ...i, replies: i.replies.map((r) => (r.id === replyId ? { ...r, verdict: 'not-quite' } : r)),
    }),
  })),
  remember: (itemId) => set((s) => ({ items: s.items.map((i) => (i.id === itemId ? { ...i, rememberCount: i.rememberCount + 1 } : i)) })),
  switchUser: (user) => set({ user, screen: 'room' }),
  showToast: (toast) => set({ toast }),
  setPrefs: (p) => set(p),
}))
