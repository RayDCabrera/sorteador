import { useEffect } from 'react'
import { bulbColor, DEFAULT_SLOT_COLOR, type Branding } from './branding.ts'

/** El tema y el color del tragamonedas van en la raíz del documento para que alcancen a toda la pantalla. */
export function useTheme({ theme, slotColor }: Branding) {
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.setProperty('--slot-color', slotColor || DEFAULT_SLOT_COLOR)
    root.style.setProperty('--bulb-color', bulbColor(slotColor))
  }, [theme, slotColor])
}
