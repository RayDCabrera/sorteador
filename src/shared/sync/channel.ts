import type { PublicView } from '../../domain/publicView.ts'
import type { LogoSize } from '../images/logoSize.ts'
import type { Pictures } from '../images/pictures.ts'

export const CHANNEL_NAME = 'sorteador.publico'
export const PUBLIC_HASH = '#publico'

/** `hello` lo manda la pantalla del público al abrirse, para pedir el estado actual. */
export type Message =
  | { type: 'hello' }
  | { type: 'view'; view: PublicView; title: string; logoSize: LogoSize }
  | { type: 'images'; images: Pictures }

export function openPublicScreen() {
  // Con nombre fijo, un segundo clic reutiliza la misma ventana.
  window.open(`${location.pathname}${PUBLIC_HASH}`, 'sorteador-publico', 'popup,width=1200,height=800')?.focus()
}
