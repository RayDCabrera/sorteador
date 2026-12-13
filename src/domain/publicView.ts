import type { Winner } from './draw.ts'
import type { Session } from './session.ts'

export const LAST_WINNERS_SHOWN = 5
export const FINAL_WINNERS_SHOWN = 10

export interface StageView {
  phase: 'ready' | 'spinning' | 'winner'
  position: number
  total: number
  prize: string
  /** Cantidad de rodillos. */
  length: number
  winner?: { number: string; name: string }
  /** En orden de sorteo. Trae uno de más para poder ocultar al recién sorteado. */
  recent: Winner[]
}

/** Lo que se le puede mostrar al público: no incluye la lista de participantes. */
export type PublicView = { phase: 'waiting' } | { phase: 'finished'; winners: Winner[] } | StageView

export function toStageView({ phase, draw }: Session & { phase: StageView['phase'] }): StageView {
  const { remaining, prizes, winners } = draw
  const last = phase === 'winner' ? winners.at(-1) : undefined
  const length = [...remaining, ...winners.map((w) => w.participant)].reduce(
    (max, participant) => Math.max(max, participant.number.length),
    0,
  )

  return {
    phase,
    position: last ? winners.length : winners.length + 1,
    total: winners.length + prizes.length,
    prize: (last?.prize ?? prizes[0]).description,
    length,
    winner: last && { number: last.participant.number, name: last.participant.name },
    recent: winners.slice(-(LAST_WINNERS_SHOWN + 1)),
  }
}

export function toPublicView(session: Session | null): PublicView {
  if (session === null) return { phase: 'waiting' }
  const { phase, draw } = session
  if (phase === 'finished') return { phase, winners: draw.winners.slice(-FINAL_WINNERS_SHOWN) }
  return toStageView({ phase, draw })
}
