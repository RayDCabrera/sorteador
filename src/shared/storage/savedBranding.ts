import { DEFAULT_THEME, isColor, isTheme, type Branding } from '../branding.ts'
import { DEFAULT_LOGO_SIZE, isLogoSize } from '../images/logoSize.ts'

const KEYS: Record<keyof Branding, string> = {
  title: 'sorteador.title',
  titleColor: 'sorteador.titleColor.v2',
  logoSize: 'sorteador.logoSize',
  theme: 'sorteador.theme',
  slotColor: 'sorteador.slotColor',
}

/** Antes el negro era el color por defecto y se guardaba igual que uno elegido. */
const OLD_COLOR_KEY = 'sorteador.titleColor'

function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function loadColor(): string {
  const saved = read(KEYS.titleColor)
  if (saved !== null) return isColor(saved) ? saved : ''
  const old = read(OLD_COLOR_KEY)
  return isColor(old) && old !== '#000000' ? old : ''
}

/** El título se devuelve como se escribió; vacío significa el título por defecto. */
export function loadBranding(): Branding {
  const size = read(KEYS.logoSize)
  const theme = read(KEYS.theme)
  const slotColor = read(KEYS.slotColor)
  return {
    title: read(KEYS.title) ?? '',
    titleColor: loadColor(),
    logoSize: isLogoSize(size) ? size : DEFAULT_LOGO_SIZE,
    theme: isTheme(theme) ? theme : DEFAULT_THEME,
    slotColor: isColor(slotColor) ? slotColor : '',
  }
}

export function saveBranding(branding: Branding) {
  try {
    for (const key of Object.keys(KEYS) as (keyof Branding)[]) localStorage.setItem(KEYS[key], branding[key])
  } catch {
    // Si no se puede guardar, los cambios duran hasta recargar.
  }
}
