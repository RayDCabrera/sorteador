import type { DrawState } from '../../domain/draw.ts'
import { ActionButton } from '../../shared/components/ActionButton.tsx'
import { WinnersTable } from '../../shared/components/WinnersTable.tsx'

export function ResultsScreen({ draw, onReset }: { draw: DrawState; onReset: () => void }) {
  return (
    <section>
      <h2>Sorteo finalizado</h2>
      {draw.prizes.length > 0 && <p>Premios sin sortear: {draw.prizes.length}</p>}
      <WinnersTable winners={draw.winners} />
      <ActionButton
        label="Reiniciar"
        onClick={() => {
          if (window.confirm('¿Reiniciar el sorteo? Se borran todos los ganadores.')) onReset()
        }}
      />
    </section>
  )
}
