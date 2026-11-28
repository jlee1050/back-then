/** Nostalgic film mood: warm light leaks, soft vignette and film grain.
 *  Rendered once (first child of .app). Every layer is decorative (aria-hidden, pointer-events: none) and sits
 *  BEHIND all content (z-index -1), so it only tints the bare page background and can never cover text or controls.
 *  Animations are slow (>= 1s per change) and switch off with reduceMotion (.reduce-motion / prefers-reduced-motion). */
export default function FilmMood() {
  return (
    <>
    <div className="bg-gradient" aria-hidden="true" />
    <div className="bloom" aria-hidden="true" />
    <div className="film" aria-hidden="true">
      <div className="film-leak leak-a" />
      <div className="film-leak leak-b" />
      <div className="film-leak leak-c" />
      <div className="film-vignette" />
      <div className="film-grain" />
    </div>
    </>
  )
}

/** Small soft lens flare near the top corner of the room scene (room screen only). Rendered inside the scene,
 *  above the painting/canvas but below the sticky-note buttons. */
export function LensFlare() {
  return (
    <div className="lens-flare" aria-hidden="true">
      <span className="flare-1" /><span className="flare-2" /><span className="flare-3" />
    </div>
  )
}
