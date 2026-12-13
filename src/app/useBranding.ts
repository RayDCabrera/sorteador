import { useMemo, useState } from 'react'
import { DEFAULT_TITLE, type Branding } from '../shared/branding.ts'
import { loadBranding, saveBranding } from '../shared/storage/savedBranding.ts'

export function useBranding() {
  const [chosen, setChosen] = useState(loadBranding)
  const shown = useMemo(() => ({ ...chosen, title: chosen.title.trim() || DEFAULT_TITLE }), [chosen])

  function change(changes: Partial<Branding>) {
    const next = { ...chosen, ...changes }
    saveBranding(next)
    setChosen(next)
  }

  return { chosen, shown, change }
}
