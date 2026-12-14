import type { ReactNode } from 'react'
import { LAST_WINNERS_SHOWN, type StageView } from '../../domain/publicView.ts'
import { WinnersTable } from '../components/WinnersTable.tsx'
import { Flanked } from '../images/Flanked.tsx'
import type { ImageUrls } from '../images/useImageUrls.ts'
import { SlotDisplay } from './SlotDisplay.tsx'
import './stage.css'

interface Props {
  view: StageView
  images: ImageUrls
  revealing: boolean
  stopped: number | null
  /** Botones o avisos, debajo del anuncio. */
  children?: ReactNode
}

export function Stage({ view, images, revealing, stopped, children }: Props) {
  const { phase, position, total, prize, length, winner, recent } = view
  const announced = revealing ? recent.slice(0, -1) : recent
  const rows = announced.slice(-LAST_WINNERS_SHOWN).reverse()

  return (
    <>
      <h2 className="prize">
        Premio {position} de {total}: {prize}
      </h2>

      <Flanked images={images}>
        <SlotDisplay length={length} number={winner?.number} stopped={stopped} />
      </Flanked>

      <p className="announcement" aria-live="polite">
        {winner && !revealing && <span className="winner-name">Ganador: {winner.name}</span>}
        {phase === 'spinning' && 'Sorteando…'}
        {revealing && 'Deteniendo…'}
      </p>

      {children}

      {rows.length > 0 && (
        <div className="recent">
          <h3>Últimos ganadores</h3>
          <WinnersTable winners={rows} />
        </div>
      )}
    </>
  )
}
