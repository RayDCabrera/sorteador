import { WinnersTable } from '../../shared/components/WinnersTable.tsx'
import { Stage } from '../../shared/stage/Stage.tsx'
import { useReveal } from '../../shared/stage/useReveal.ts'
import { usePublicView } from './usePublicView.ts'
import './public-screen.css'

export function PublicScreen() {
  const { view, title } = usePublicView()
  const stage = view.phase === 'waiting' || view.phase === 'finished' ? undefined : view
  const { revealing, stopped } = useReveal(stage?.phase, stage?.length ?? 0)
  // Aviso de qué botón se acaba de presionar en la pantalla del operador.
  const pressed = stage?.phase === 'spinning' ? 'Sortear' : revealing ? 'Detener' : null

  return (
    <main className="public">
      <h1>{title}</h1>
      {view.phase === 'waiting' && <p>El sorteo está por comenzar.</p>}
      {view.phase === 'finished' && (
        <>
          <h2>Sorteo finalizado</h2>
          <h3>Últimos ganadores</h3>
          <WinnersTable winners={view.winners.toReversed()} />
        </>
      )}
      {stage && (
        <Stage view={stage} revealing={revealing} stopped={stopped}>
          {pressed && (
            <p className="pressed-area">
              <span className="pressed" key={pressed}>
                {pressed}
              </span>
            </p>
          )}
        </Stage>
      )}
    </main>
  )
}
