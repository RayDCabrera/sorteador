import { openPublicScreen } from '../sync/channel.ts'

export function PublicScreenButton() {
  return (
    <p>
      <button type="button" onClick={openPublicScreen}>
        Abrir pantalla del público
      </button>
    </p>
  )
}
