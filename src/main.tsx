import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
// Fonts are bundled locally (@fontsource), so they work offline at the venue.
import '@fontsource/caveat/500.css'
import '@fontsource/caveat/600.css'
import '@fontsource/caveat/700.css'
import '@fontsource/fraunces/600.css'
import '@fontsource/fraunces/700.css'
import '@fontsource/nunito/400.css'
import '@fontsource/nunito/600.css'
import '@fontsource/nunito/700.css'
import './shared/tokens.css'

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
