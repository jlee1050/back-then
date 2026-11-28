import { useState } from 'react'
import { useApp } from '../../shared/store'

export default function Setup() {
  const { user, setUser, go } = useApp()
  const [hometown, setHometown] = useState(user?.hometown ?? '')
  const [yearFrom, setFrom] = useState(user?.yearFrom ?? 2003)
  const [yearTo, setTo] = useState(user?.yearTo ?? 2012)
  return (
    <main>
      <h1>Where did you live, and when?</h1>
      <label htmlFor="setup-hometown">Hometown</label><input id="setup-hometown" value={hometown} onChange={(e) => setHometown(e.target.value)} />
      <div className="row">
        <label htmlFor="setup-from">From</label><input id="setup-from" type="number" value={yearFrom} onChange={(e) => setFrom(+e.target.value)} />
        <label htmlFor="setup-to">To</label><input id="setup-to" type="number" value={yearTo} onChange={(e) => setTo(+e.target.value)} />
      </div>
      <button className="primary" onClick={() => { setUser({ name: user?.name ?? 'Maya', hometown, yearFrom, yearTo }); go('select') }}>Continue</button>
      <p><small>Captions use automatic speech-to-text. No generative AI is used for memories or answers.</small></p>
    </main>
  )
}
