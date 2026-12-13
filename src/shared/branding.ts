import type { LogoSize } from './images/logoSize.ts'

/** Cómo se presenta el sorteo, elegido por el operador. Las imágenes van aparte. */
export interface Branding {
  title: string
  titleColor: string
  logoSize: LogoSize
}

export const DEFAULT_TITLE = 'Sorteador'
export const DEFAULT_TITLE_COLOR = '#000000'
export const MAX_TITLE_LENGTH = 80

export const isColor = (value: unknown): value is string =>
  typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)
