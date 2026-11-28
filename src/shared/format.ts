// Small text helpers shared by screens.
export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
export const replyLabel = (n: number) => plural(n, 'reply', 'replies')
export const sharedLabel = (n: number) => n === 0 ? 'Shared' : `Shared · ${n} ${n === 1 ? 'remembers' : 'remember'}`
export const rememberLabel = (n: number) => `${plural(n, 'person', 'people')} ${n === 1 ? 'remembers' : 'remember'} this too`
