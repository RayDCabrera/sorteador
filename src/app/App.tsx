import { next, spin, startSession, stop, type Session } from '../domain/session.ts'
import { DrawScreen } from '../features/draw/DrawScreen.tsx'
import { ResultsScreen } from '../features/results/ResultsScreen.tsx'
import { SetupScreen } from '../features/setup/SetupScreen.tsx'
import { useSession } from './useSession.ts'

export function App() {
  const { session, update, saveFailed } = useSession()
  const step = (change: (session: Session) => Session) => () => update((s) => s && change(s))
  const reset = () => update(() => null)

  return (
    <main>
      <h1>Sorteador</h1>
      {saveFailed && (
        <p role="alert" className="warning">
          No se pudo guardar el avance. No recargues ni cierres la página.
        </p>
      )}

      {session === null ? (
        <SetupScreen onStart={(participants, prizes) => update(() => startSession(participants, prizes))} />
      ) : session.phase === 'finished' ? (
        <ResultsScreen draw={session.draw} onReset={reset} />
      ) : (
        <DrawScreen
          session={session}
          onSpin={step(spin)}
          onStop={step(stop)}
          onNext={step(next)}
          onReset={reset}
        />
      )}
    </main>
  )
}
