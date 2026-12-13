import type { Participant } from './participants.ts'
import type { Prize } from './prizes.ts'
import { secureRandomInt, type RandomInt } from './random.ts'

export interface Winner {
  participant: Participant
  prize: Prize
}

export interface DrawState {
  /** Participantes que todavía no ganaron. */
  remaining: Participant[]
  /** Premios sin entregar, en orden. */
  prizes: Prize[]
  winners: Winner[]
}

export function createDraw(participants: Participant[], prizes: Prize[]): DrawState {
  return { remaining: [...participants], prizes: [...prizes], winners: [] }
}

export function isFinished({ remaining, prizes }: DrawState): boolean {
  return remaining.length === 0 || prizes.length === 0
}

/** Cada cupón tiene la misma probabilidad de salir. */
export function pickByCoupons(participants: Participant[], randomInt: RandomInt): Participant {
  const total = participants.reduce((sum, { coupons }) => sum + coupons, 0)
  let ticket = randomInt(total)
  for (const participant of participants) {
    if (ticket < participant.coupons) return participant
    ticket -= participant.coupons
  }
  throw new Error('El número al azar quedó fuera de rango')
}

/** Sortea el premio que sigue. No modifica el estado recibido. */
export function drawNext(state: DrawState, randomInt: RandomInt = secureRandomInt): DrawState {
  if (isFinished(state)) return state

  const [prize, ...prizes] = state.prizes
  const participant = pickByCoupons(state.remaining, randomInt)
  return {
    remaining: state.remaining.filter((other) => other !== participant),
    prizes,
    winners: [...state.winners, { participant, prize }],
  }
}
