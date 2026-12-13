import { DEFAULT_LOGO_SIZE, isLogoSize, type LogoSize } from '../images/logoSize.ts'

const KEY = 'sorteador.logoSize'

export function loadLogoSize(): LogoSize {
  try {
    const saved = localStorage.getItem(KEY)
    return isLogoSize(saved) ? saved : DEFAULT_LOGO_SIZE
  } catch {
    return DEFAULT_LOGO_SIZE
  }
}

export function saveLogoSize(size: LogoSize) {
  try {
    localStorage.setItem(KEY, size)
  } catch {
    // Si no se puede guardar, el tamaño dura hasta recargar.
  }
}
