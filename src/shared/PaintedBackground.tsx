import { useApp } from './store'

/** Hand-painted animated background (public/assets/background/): a person looking out of a curtained window at a
 *  sunset city. Used on the first screen, room picker, inbox and answer screens (not the kitchen, which has its own
 *  painting). Decorative: aria-hidden, behind everything; the scrim keeps text on top of it readable. */
export default function PaintedBackground() {
  const reduce = useApp((s) => s.reduceMotion)
  return (
    <div className="bg-painting" aria-hidden="true">
      {reduce
        ? <img src="/assets/background/background.jpg" alt="" />
        : <video autoPlay muted loop playsInline poster="/assets/background/background.jpg">
            <source src="/assets/background/background.webm" type="video/webm" />
            <source src="/assets/background/background.mp4" type="video/mp4" />
          </video>}
      <div className="bg-scrim" />
    </div>
  )
}
