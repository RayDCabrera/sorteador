import { useEffect } from 'react'
import type { Theme } from './branding.ts'

/** El tema va en la raíz del documento para que alcance a toda la pantalla. */
export function useTheme(theme: Theme) {
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
}
