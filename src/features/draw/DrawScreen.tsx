import { toStageView } from '../../domain/publicView.ts'
import type { Session } from '../../domain/session.ts'
import type { ImageUrls } from '../../shared/images/useImageUrls.ts'
import { ActionButton } from '../../shared/components/ActionButton.tsx'
import { Stage } from '../../shared/stage/Stage.tsx'
import { useReveal } from '../../shared/stage/useReveal.ts'
import { ResetMenu } from './ResetMenu.tsx'
import './draw.css'

interface Props {
  session: Session & { phase: 'ready' | 'spinning' | 'winner' }
  images: ImageUrls
  onSpin: () => void
  onStop: () => void
  onNext: () => void
  onReset: () => void
}

export function DrawScreen({ session, images, onSpin, onStop, onNext, onReset }: Props) {
  const view = toStageView(session)
  const { phase } = view
  const { revealing, stopped } = useReveal(phase, view.length)
  const more = session.draw.prizes.length > 0 && session.draw.remaining.length > 0

  return (
    <section className="draw">
      {phase !== 'spinning' && !revealing && <ResetMenu onReset={onReset} />}

      <Stage view={view} images={images} revealing={revealing} stopped={stopped}>
        {phase === 'ready' && <ActionButton key="spin" label="Sortear" onClick={onSpin} />}
        {phase === 'spinning' && <ActionButton key="stop" label="Detener" onClick={onStop} />}
        {phase === 'winner' && !revealing && (
          <ActionButton key="next" label={more ? 'Siguiente premio' : 'Ver resultados'} onClick={onNext} />
        )}
      </Stage>
    </section>
  )
}
