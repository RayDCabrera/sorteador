import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PublicScreen } from '../features/public-screen/PublicScreen.tsx'
import { PUBLIC_HASH } from '../shared/sync/channel.ts'
import '../styles/global.css'
import { App } from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {location.hash === PUBLIC_HASH ? <PublicScreen /> : <App />}
  </StrictMode>,
)
