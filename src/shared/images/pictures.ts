/** Lugares de la pantalla donde puede ir una imagen. */
export type Slot = 'logo' | 'left' | 'right'

/** La imagen de un lugar: la que trae la app, ninguna o una elegida por el operador. */
export type Picture = 'default' | 'none' | Blob

export type Pictures = Record<Slot, Picture>

/** La app no trae logo: cada sorteo pone el suyo, si quiere. */
export const DEFAULT_PICTURES: Pictures = { logo: 'none', left: 'default', right: 'default' }

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024

/** Devuelve el motivo del rechazo, o null si la imagen sirve. */
export function imageProblem({ type, size }: { type: string; size: number }): string | null {
  if (type !== 'image/png' && type !== 'image/jpeg') return 'La imagen tiene que ser PNG o JPG.'
  if (size > MAX_IMAGE_BYTES) return 'La imagen no puede pesar más de 5 MB.'
  return null
}
