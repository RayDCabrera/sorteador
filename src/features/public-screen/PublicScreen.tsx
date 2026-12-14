import { Flanked } from '../../shared/images/Flanked.tsx'
import { Heading } from '../../shared/images/Heading.tsx'
import { useImageUrls } from '../../shared/images/useImageUrls.ts'
import { WinnersTable } from '../../shared/components/WinnersTable.tsx'
import { Stage } from '../../shared/stage/Stage.tsx'
import { useReveal } from '../../shared/stage/useReveal.ts'
import { useTheme } from '../../shared/useTheme.ts'
import { usePublicView } from './usePublicView.ts'
import './public-screen.css'

export function PublicScreen() {
  const { view, branding, images } = usePublicView()
  const urls = useImageUrls(images)
  useTheme(branding.theme)
  const stage = view.phase === 'waiting' || view.phase === 'finished' ? undefined : view
  const { revealing, stopped } = useReveal(stage?.phase, stage?.length ?? 0)
  // Aviso de qué botón se acaba de presionar en la pantalla del operador.
  const pressed = stage?.phase === 'spinning' ? 'Sortear' : revealing ? 'Detener' : null

  return (
    <main className="public">
      <Heading logo={urls.logo} branding={branding} />
      {view.phase === 'waiting' && (
        <Flanked images={urls}>
          <p>El sorteo está por comenzar.</p>
        </Flanked>
      )}
      {view.phase === 'finished' && (
        <>
          <h2>Sorteo finalizado</h2>
          <h3>Últimos ganadores</h3>
          <WinnersTable winners={view.winners.toReversed()} />
        </>
      )}
      {stage && (
        <Stage view={stage} images={urls} revealing={revealing} stopped={stopped}>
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
