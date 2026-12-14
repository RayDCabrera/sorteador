import { useEffect, useMemo, useState } from 'react'
import { DEFAULT_TITLE, type Branding } from '../shared/branding.ts'
import { loadBranding, saveBranding } from '../shared/storage/savedBranding.ts'

export function useBranding() {
  const [chosen, setChosen] = useState(loadBranding)
  const shown = useMemo(() => ({ ...chosen, title: chosen.title.trim() || DEFAULT_TITLE }), [chosen])

  // Los cambios hechos en otra pestaña se toman también en esta.
  useEffect(() => {
    const reload = () => setChosen(loadBranding())
    window.addEventListener('storage', reload)
    return () => window.removeEventListener('storage', reload)
  }, [])

  function change(changes: Partial<Branding>) {
    const next = { ...chosen, ...changes }
    saveBranding(next)
    setChosen(next)
  }

  return { chosen, shown, change }
}
