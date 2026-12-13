import { useMemo, useState } from 'react'
import { toPublicView } from '../domain/publicView.ts'
import { next, spin, startSession, stop, type Session } from '../domain/session.ts'
import { DrawScreen } from '../features/draw/DrawScreen.tsx'
import { ResultsScreen } from '../features/results/ResultsScreen.tsx'
import { ModePicker } from '../features/setup/ModePicker.tsx'
import { TitleEditor } from '../features/setup/TitleEditor.tsx'
import { SetupScreen } from '../features/setup/SetupScreen.tsx'
import { PublicScreenButton } from '../shared/components/PublicScreenButton.tsx'
import { loadMode, saveMode, type Mode } from '../shared/storage/savedMode.ts'
import { DEFAULT_TITLE, loadTitle, saveTitle } from '../shared/storage/savedTitle.ts'
import { usePublishView } from './usePublishView.ts'
import { useSession } from './useSession.ts'

export function App() {
  const { session, update, saveFailed } = useSession()
  const [mode, setMode] = useState(loadMode)
  const [typedTitle, setTypedTitle] = useState(loadTitle)
  const title = typedTitle.trim() || DEFAULT_TITLE
  usePublishView(
    useMemo(() => toPublicView(session), [session]),
    title,
  )

  const step = (change: (session: Session) => Session) => () => update((s) => s && change(s))
  const reset = () => update(() => null)
  const changeTitle = (value: string) => {
    saveTitle(value)
    setTypedTitle(value)
  }
  const changeMode = (value: Mode) => {
    saveMode(value)
    setMode(value)
  }

  return (
    <main>
      <h1>{title}</h1>
      {saveFailed && (
        <p role="alert" className="warning">
          No se pudo guardar el avance. No recargues ni cierres la página.
        </p>
      )}

      {session === null && (
        <>
          <ModePicker mode={mode} onChange={changeMode} />
          <TitleEditor title={typedTitle} onChange={changeTitle} />
        </>
      )}
      {mode === 'dual' && <PublicScreenButton />}
      {mode === 'dual' && session && session.phase !== 'finished' && (
        <p className="operator">Operador · Quedan {session.draw.remaining.length} participantes</p>
      )}

      {session === null ? (
        <SetupScreen onStart={(participants, prizes, source) => update(() => startSession(participants, prizes, source))} />
      ) : session.phase === 'finished' ? (
        <ResultsScreen session={session} title={title} onReset={reset} />
      ) : (
        <DrawScreen
          session={{ ...session, phase: session.phase }}
          onSpin={step(spin)}
          onStop={step(stop)}
          onNext={step(next)}
          onReset={reset}
        />
      )}
    </main>
  )
}
