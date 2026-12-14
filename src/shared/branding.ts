import type { LogoSize } from './images/logoSize.ts'

export type Theme = 'light' | 'dark'

/** Cómo se presenta el sorteo, elegido por el operador. Las imágenes van aparte. */
export interface Branding {
  title: string
  /** Vacío: el color sigue al tema. */
  titleColor: string
  logoSize: LogoSize
  theme: Theme
  /** Color del mueble del tragamonedas. Vacío: dorado. */
  slotColor: string
}

export const DEFAULT_TITLE = 'Sorteador'
export const DEFAULT_THEME: Theme = 'light'
export const MAX_TITLE_LENGTH = 80

/** El color de texto de cada tema. */
export const THEME_TEXT: Record<Theme, string> = { light: '#1b1f4a', dark: '#ffffff' }

export const DEFAULT_SLOT_COLOR = '#ffc83d'

export const isColor = (value: unknown): value is string =>
  typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)

export const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark'

/** Claridad percibida de un color, de 0 (negro) a 255 (blanco). */
function brightness(color: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b
}

/** Color del título en el PDF, que es papel blanco: uno muy claro no se leería. */
export function printableColor(color: string): string {
  return isColor(color) && brightness(color) <= 190 ? color : '#000000'
}

/** Las bombillas son blancas, salvo sobre un mueble tan claro que no se verían. */
export function bulbColor(slotColor: string): string {
  return isColor(slotColor) && brightness(slotColor) > 225 ? '#1b1f4a' : '#ffffff'
}
