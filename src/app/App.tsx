import { useMemo, useState } from 'react'
import { toPublicView } from '../domain/publicView.ts'
import { next, spin, startSession, stop, type Session } from '../domain/session.ts'
import { DrawScreen } from '../features/draw/DrawScreen.tsx'
import { ResultsScreen } from '../features/results/ResultsScreen.tsx'
import { ImagePicker } from '../features/setup/ImagePicker.tsx'
import { ModePicker } from '../features/setup/ModePicker.tsx'
import { ThemePicker } from '../features/setup/ThemePicker.tsx'
import { TitleEditor } from '../features/setup/TitleEditor.tsx'
import { SetupScreen } from '../features/setup/SetupScreen.tsx'
import { Heading } from '../shared/images/Heading.tsx'
import { useImageUrls } from '../shared/images/useImageUrls.ts'
import { PublicScreenButton } from '../shared/components/PublicScreenButton.tsx'
import { loadMode, saveMode, type Mode } from '../shared/storage/savedMode.ts'
import { useTheme } from '../shared/useTheme.ts'
import { usePublishView } from './usePublishView.ts'
import { useSession } from './useSession.ts'
import { Footer } from './Footer.tsx'
import { useBranding } from './useBranding.ts'
import { usePictures } from './usePictures.ts'

export function App() {
  const { session, update, saveFailed } = useSession()
  const [mode, setMode] = useState(loadMode)
  const sides = usePictures()
  const imageUrls = useImageUrls(sides.images)
  const branding = useBranding()
  useTheme(branding.shown.theme)
  usePublishView(useMemo(() => toPublicView(session), [session]), branding.shown)

  const step = (change: (session: Session) => Session) => () => update((s) => s && change(s))
  const reset = () => update(() => null)
  const changeMode = (value: Mode) => {
    saveMode(value)
    setMode(value)
  }

  return (
    <>
      <main>
        <Heading logo={imageUrls.logo} branding={branding.shown} />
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

        {mode === 'dual' && session !== null && <PublicScreenButton />}
        {mode === 'dual' && session && session.phase !== 'finished' && (
          <p className="operator">Operador · Quedan {session.draw.remaining.length} participantes</p>
        )}

        {session === null ? (
          <div className="preparation">
            <h2>Preparar sorteo</h2>
            <div className="columns">
              <div>
                <TitleEditor branding={branding.chosen} onChange={branding.change} />
                <ImagePicker
                  images={sides.images}
                  urls={imageUrls}
                  disabled={!sides.loaded}
                  logoSize={branding.chosen.logoSize}
                  onChange={sides.change}
                  onLogoSizeChange={(logoSize) => branding.change({ logoSize })}
                />
              </div>
              <div>
                <div className="choices">
                  <ModePicker mode={mode} onChange={changeMode}>
                    {mode === 'dual' && <PublicScreenButton />}
                  </ModePicker>
                  <ThemePicker theme={branding.chosen.theme} onChange={(theme) => branding.change({ theme })} />
                </div>
                <SetupScreen
                  onStart={(participants, prizes, source) => update(() => startSession(participants, prizes, source))}
                />
              </div>
            </div>
          </div>
        ) : session.phase === 'finished' ? (
          <ResultsScreen
            session={session}
            branding={branding.shown}
            logo={sides.images.logo instanceof Blob ? sides.images.logo : null}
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
      {session === null && <Footer />}
    </>
  )
}
