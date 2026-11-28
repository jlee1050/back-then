import { useState } from 'react'
import { useApp } from '../shared/store'
import { FRANK, MOCK_USER } from '../shared/mock'
import { APP_NAME } from '../shared/app'
import SettingsSheet from './SettingsSheet'

// Slim app bar: name, demo user switcher (segmented control), settings.
export default function TopBar() {
  const { user, switchUser, go } = useApp()
  const [open, setOpen] = useState(false)
  return (
    <header className="topbar">
      {/* Home: back to the first screen. Swap the text for the drawn logo later (keep the accessible name). */}
      <button className="brand" aria-label={`${APP_NAME}, back to start`} onClick={() => go('setup')}>{APP_NAME}</button>
      <div className="seg" role="group" aria-label="Demo: viewing as">
        {[MOCK_USER, FRANK].map((u) => (
          <button key={u.name} aria-pressed={user?.name === u.name} onClick={() => switchUser(u)}>{u.name}</button>
        ))}
      </div>
      <button className="icon-btn" aria-label="Settings" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
        </svg>
      </button>
      {open && <SettingsSheet onClose={() => setOpen(false)} />}
    </header>
  )
}
