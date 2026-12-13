import { useMemo, useState } from 'react'
import { toPublicView } from '../domain/publicView.ts'
import { next, spin, startSession, stop, type Session } from '../domain/session.ts'
import { DrawScreen } from '../features/draw/DrawScreen.tsx'
import { ResultsScreen } from '../features/results/ResultsScreen.tsx'
import { ImagePicker } from '../features/setup/ImagePicker.tsx'
import { ModePicker } from '../features/setup/ModePicker.tsx'
import { TitleEditor } from '../features/setup/TitleEditor.tsx'
import { SetupScreen } from '../features/setup/SetupScreen.tsx'
import { Heading } from '../shared/images/Heading.tsx'
import { useImageUrls } from '../shared/images/useImageUrls.ts'
import { PublicScreenButton } from '../shared/components/PublicScreenButton.tsx'
import { loadLogoSize, saveLogoSize } from '../shared/storage/savedLogoSize.ts'
import type { LogoSize } from '../shared/images/logoSize.ts'
import { loadMode, saveMode, type Mode } from '../shared/storage/savedMode.ts'
import { DEFAULT_TITLE, loadTitle, saveTitle } from '../shared/storage/savedTitle.ts'
import { usePublishView } from './usePublishView.ts'
import { useSession } from './useSession.ts'
import { usePictures } from './usePictures.ts'

export function App() {
  const { session, update, saveFailed } = useSession()
  const [mode, setMode] = useState(loadMode)
  const sides = usePictures()
  const imageUrls = useImageUrls(sides.images)
  const [logoSize, setLogoSize] = useState(loadLogoSize)
  const [typedTitle, setTypedTitle] = useState(loadTitle)
  const title = typedTitle.trim() || DEFAULT_TITLE
  usePublishView(
    useMemo(() => toPublicView(session), [session]),
    title,
    logoSize,
  )

  const step = (change: (session: Session) => Session) => () => update((s) => s && change(s))
  const reset = () => update(() => null)
  const changeTitle = (value: string) => {
    saveTitle(value)
    setTypedTitle(value)
  }
  const changeLogoSize = (value: LogoSize) => {
    saveLogoSize(value)
    setLogoSize(value)
  }
  const changeMode = (value: Mode) => {
    saveMode(value)
    setMode(value)
  }

  return (
    <main>
      <Heading logo={imageUrls.logo} logoSize={logoSize} title={title} />
      {saveFailed && (
        <p role="alert" className="warning">
          No se pudo guardar el avance. No recargues ni cierres la página.
        </p>
      )}

      {sides.saveFailed && (
        <p role="alert" className="warning">
          No se pudo guardar la imagen: se perderá al recargar.
        </p>
      )}

      {session === null && (
        <>
          <h2>Preparar sorteo</h2>
          <ModePicker mode={mode} onChange={changeMode} />
          <TitleEditor title={typedTitle} onChange={changeTitle} />
          <ImagePicker
            images={sides.images}
            urls={imageUrls}
            disabled={!sides.loaded}
            logoSize={logoSize}
            onChange={sides.change}
            onLogoSizeChange={changeLogoSize}
          />
        </>
      )}
      {mode === 'dual' && <PublicScreenButton />}
      {mode === 'dual' && session && session.phase !== 'finished' && (
        <p className="operator">Operador · Quedan {session.draw.remaining.length} participantes</p>
      )}

      {session === null ? (
        <SetupScreen onStart={(participants, prizes, source) => update(() => startSession(participants, prizes, source))} />
      ) : session.phase === 'finished' ? (
        <ResultsScreen
          session={session}
          title={title}
          logo={sides.images.logo instanceof Blob ? sides.images.logo : null}
          logoSize={logoSize}
          onReset={reset}
        />
      ) : (
        <DrawScreen
          session={{ ...session, phase: session.phase }}
          images={imageUrls}
          onSpin={step(spin)}
          onStop={step(stop)}
          onNext={step(next)}
          onReset={reset}
        />
      )}
    </main>
  )
}
