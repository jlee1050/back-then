// WebGL support check (cached) and a reader for colour tokens, so 3D scenes use the same palette as tokens.css.
let cached: boolean | null = null
export function hasWebGL() {
  if (cached !== null) return cached
  try { const c = document.createElement('canvas'); cached = !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { cached = false }
  return cached
}

export function cssVar(name: string, fallback: string) {
  if (typeof window === 'undefined') return fallback
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}
