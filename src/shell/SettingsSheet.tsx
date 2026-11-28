import { useEffect, useRef } from 'react'
import { useApp } from '../shared/store'

// Native <dialog> gives focus trapping, Esc to close and a backdrop for free.
export default function SettingsSheet({ onClose }: { onClose: () => void }) {
  const { textScale, reduceMotion, setPrefs } = useApp()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return (
    <dialog ref={ref} className="sheet" aria-labelledby="settings-title" onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close() }}>
      <h2 id="settings-title">Settings</h2>
      <div className="field">
        <label htmlFor="pref-text-size">Text size</label>
        <select id="pref-text-size" value={textScale} onChange={(e) => setPrefs({ textScale: Number(e.target.value) as 1 | 1.25 | 1.5 })}>
          <option value={1}>Default</option>
          <option value={1.25}>Large</option>
          <option value={1.5}>Extra large</option>
        </select>
      </div>
      <div className="field check">
        <input id="pref-reduce-motion" type="checkbox" checked={reduceMotion} onChange={(e) => setPrefs({ reduceMotion: e.target.checked })} />
        <label htmlFor="pref-reduce-motion">Reduce motion</label>
      </div>
      <button className="primary" onClick={() => ref.current?.close()}>Done</button>
    </dialog>
  )
}
