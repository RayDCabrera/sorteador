export type LogoSize = 'small' | 'medium' | 'large'

/** El alto en pantalla está en el CSS (.logo-small, etc.); aquí, el del PDF en milímetros. */
export const LOGO_SIZES: Record<LogoSize, { label: string; mm: number }> = {
  small: { label: 'Pequeño', mm: 14 },
  medium: { label: 'Mediano', mm: 22 },
  large: { label: 'Grande', mm: 32 },
}

export const DEFAULT_LOGO_SIZE: LogoSize = 'medium'

export const isLogoSize = (value: unknown): value is LogoSize =>
  typeof value === 'string' && Object.hasOwn(LOGO_SIZES, value)
