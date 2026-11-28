import { Component, type ReactNode } from 'react'

// Catches render errors so one broken screen never blanks the whole app.
export default class ErrorBoundary extends Component<
  { children: ReactNode; fallback: (e: Error) => ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) { return { error } }
  render() { return this.state.error ? this.props.fallback(this.state.error) : this.props.children }
}
