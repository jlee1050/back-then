import { useEffect, useState } from 'react'
import { useApp } from '../../shared/store'
import { APP_NAME } from '../../shared/app'
import { Pin, FoundStamp, tiltStyle } from '../items/StickyNote'

const YEAR_NOW = new Date().getFullYear()
const YEARS = Array.from({ length: YEAR_NOW - 1970 + 1 }, (_, i) => YEAR_NOW - i)   // newest first

const svg = { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const
const PinIcon = () => <svg {...svg}><circle cx="12" cy="8" r="4" /><path d="M12 12v9" /></svg>
const NeighboursIcon = () => <svg {...svg}><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 14.5c2.8-.5 6 1.3 6 5" /></svg>
const CheckIcon = () => <svg {...svg}><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></svg>
const WarnIcon = () => <svg {...svg} width={20} height={20}><path d="M12 3 2 20h20z" /><path d="M12 10v4M12 17h.01" /></svg>

/** Decorative hero: a sticky note that goes from Lost to "✓ Found with Frank" (instantly when reduceMotion is on). */
function HeroNote() {
  const reduce = useApp((s) => s.reduceMotion)
  const [found, setFound] = useState(reduce)
  useEffect(() => {
    if (reduce) { setFound(true); return }
    setFound(false)
    const t = setTimeout(() => setFound(true), 1500)
    return () => clearTimeout(t)
  }, [reduce])
  return (
    <div className="hero" aria-hidden="true">
      <div className={`postit hero-note develop${found ? ' found' : ''}`} style={tiltStyle('hero-note', reduce)}>
        <Pin />
        {found && <FoundStamp />}
        <p className="human hero-text">The candy from the corner store by my school, ~2012</p>
        <span className="note-status">{found ? '✓ Found with Frank' : 'Lost'}</span>
      </div>
    </div>
  )
}

export default function Setup() {
  const { user, setUser, selectRoom } = useApp()
  const [hometown, setHometown] = useState(user?.hometown ?? '')
  const [yearFrom, setFrom] = useState(user?.yearFrom ?? 2003)
  const [yearTo, setTo] = useState(user?.yearTo ?? 2012)
  const badRange = yearTo < yearFrom
  return (
    <main className="setup">
      <header className="setup-title">
        <h1>{APP_NAME}</h1>
        <p className="tagline">Some memories only the people who were there can finish.</p>
      </header>

      <HeroNote />

      <ol className="steps" aria-label="How it works">
        <li><PinIcon /><span>Pin a memory</span></li>
        <li><NeighboursIcon /><span>Neighbours answer</span></li>
        <li><CheckIcon /><span>Found</span></li>
      </ol>

      <section className="card" aria-labelledby="setup-heading">
        <h2 id="setup-heading">Where did you live, and when?</h2>
        <div className="field-group">
          <label htmlFor="setup-hometown">Hometown</label>
          <input id="setup-hometown" value={hometown} placeholder="e.g. Scarborough" autoComplete="address-level2" onChange={(e) => setHometown(e.target.value)} />
        </div>
        <div className="year-pair">
          <div>
            <label htmlFor="setup-from">From</label>
            <select id="setup-from" value={yearFrom} onChange={(e) => setFrom(+e.target.value)}>
              {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="setup-to">To</label>
            <select id="setup-to" value={yearTo} aria-invalid={badRange} aria-describedby={badRange ? 'setup-year-error' : undefined} onChange={(e) => setTo(+e.target.value)}>
              {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>
        <p id="setup-year-error" className="field-error" aria-live="polite">{badRange && <><WarnIcon /> “To” can’t be earlier than “From”.</>}</p>
        <p className="helper">Only people from the same place and years will see your memories.</p>
      </section>

      <div className="setup-cta">
        <button className="primary block" disabled={badRange} onClick={() => { setUser({ name: user?.name ?? 'Maya', hometown, yearFrom, yearTo }); selectRoom('kitchen') }}>Continue</button>
      </div>

      <p className="ai-note">Captions use automatic speech-to-text. No generative AI is used for memories or answers.</p>
    </main>
  )
}
