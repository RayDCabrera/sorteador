import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PublicScreen } from '../features/public-screen/PublicScreen.tsx'
import { PUBLIC_HASH } from '../shared/sync/channel.ts'
import '@fontsource/atkinson-hyperlegible/latin-400'
import '@fontsource/atkinson-hyperlegible/latin-700'
import '@fontsource/big-shoulders-display/latin-800'
import '../styles/theme.css'
import '../styles/global.css'
import { App } from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {location.hash === PUBLIC_HASH ? <PublicScreen /> : <App />}
  </StrictMode>,
)
