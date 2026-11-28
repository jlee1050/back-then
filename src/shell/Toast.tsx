import { useEffect } from 'react'
import { useApp } from '../shared/store'

// The status region is always mounted so screen readers announce new messages.
export default function Toast() {
  const { toast, showToast } = useApp()
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => showToast(null), 4000)
    return () => clearTimeout(t)
  }, [toast, showToast])
  return <div role="status" className={`toast${toast ? ' show' : ''}`}>{toast}</div>
}
