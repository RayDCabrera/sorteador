import { DEFAULT_TITLE_COLOR, isColor, type Branding } from '../branding.ts'
import { DEFAULT_LOGO_SIZE, isLogoSize } from '../images/logoSize.ts'

const KEYS: Record<keyof Branding, string> = {
  title: 'sorteador.title',
  titleColor: 'sorteador.titleColor',
  logoSize: 'sorteador.logoSize',
}

function read(key: keyof Branding): string | null {
  try {
    return localStorage.getItem(KEYS[key])
  } catch {
    return null
  }
}

/** El título se devuelve como se escribió; vacío significa el título por defecto. */
export function loadBranding(): Branding {
  const color = read('titleColor')
  const size = read('logoSize')
  return {
    title: read('title') ?? '',
    titleColor: isColor(color) ? color : DEFAULT_TITLE_COLOR,
    logoSize: isLogoSize(size) ? size : DEFAULT_LOGO_SIZE,
  }
}

export function saveBranding(branding: Branding) {
  try {
    for (const key of Object.keys(KEYS) as (keyof Branding)[]) localStorage.setItem(KEYS[key], branding[key])
  } catch {
    // Si no se puede guardar, los cambios duran hasta recargar.
  }
}
