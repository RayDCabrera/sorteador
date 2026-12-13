import type { Session } from '../../domain/session.ts'
import { ActionButton } from '../../shared/components/ActionButton.tsx'
import { WinnersTable } from '../../shared/components/WinnersTable.tsx'
import { ResetMenu } from './ResetMenu.tsx'
import { SlotDisplay } from './SlotDisplay.tsx'
import './draw.css'

const LAST_WINNERS_SHOWN = 5

interface Props {
  session: Session
  onSpin: () => void
  onStop: () => void
  onNext: () => void
  onReset: () => void
}

export function DrawScreen({ session, onSpin, onStop, onNext, onReset }: Props) {
  const { phase, draw } = session
  const { remaining, prizes, winners } = draw
  const winner = phase === 'winner' ? winners.at(-1) : undefined
  const prize = winner?.prize ?? prizes[0]
  const total = winners.length + prizes.length
  const position = winner ? winners.length : winners.length + 1
  const everyone = [...remaining, ...winners.map((w) => w.participant)]
  const length = everyone.reduce((max, p) => Math.max(max, p.number.length), 0)
  const recent = winners.slice(-LAST_WINNERS_SHOWN).reverse()

  return (
    <section>
      {phase !== 'spinning' && <ResetMenu onReset={onReset} />}

      <h2>
        Premio {position} de {total}: {prize.description}
      </h2>

      <SlotDisplay length={length} number={winner?.participant.number} />

      <p className="announcement" aria-live="polite">
        {winner && `Ganador: ${winner.participant.name}`}
        {phase === 'spinning' && 'Sorteando…'}
      </p>

      {phase === 'ready' && <ActionButton key="spin" label="Sortear" onClick={onSpin} />}
      {phase === 'spinning' && <ActionButton key="stop" label="Detener" onClick={onStop} />}
      {phase === 'winner' && (
        <ActionButton
          key="next"
          label={prizes.length > 0 && remaining.length > 0 ? 'Siguiente premio' : 'Ver resultados'}
          onClick={onNext}
        />
      )}

      {recent.length > 0 && (
        <>
          <h3>Últimos ganadores</h3>
          <WinnersTable winners={recent} />
        </>
      )}
    </section>
  )
}
