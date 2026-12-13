import { createDraw, drawNext, isFinished, type DrawState } from './draw.ts'
import type { Participant } from './participants.ts'
import type { Prize } from './prizes.ts'
import { secureRandomInt, type RandomInt } from './random.ts'

/** Momento del sorteo en que está la pantalla. */
export type Phase = 'ready' | 'spinning' | 'winner' | 'finished'

/** De dónde salió la lista de participantes; va en el acta. */
export interface Source {
  fileName: string
  /** SHA-256 del archivo; null si el navegador no pudo calcularlo. */
  hash: string | null
}

export interface DrawRecord extends Source {
  participants: number
  coupons: number
  /** Fechas en formato ISO. */
  startedAt: string
  finishedAt?: string
}

export interface Session {
  phase: Phase
  draw: DrawState
  /** Falta en sorteos guardados por una versión anterior. */
  record?: DrawRecord
}

type Clock = () => string
const systemClock: Clock = () => new Date().toISOString()

export function startSession(
  participants: Participant[],
  prizes: Prize[],
  source?: Source,
  now: Clock = systemClock,
): Session {
  const record = source && {
    ...source,
    participants: participants.length,
    coupons: participants.reduce((sum, participant) => sum + participant.coupons, 0),
    startedAt: now(),
  }
  return { phase: 'ready', draw: createDraw(participants, prizes), record }
}

// Cada paso devuelve la misma sesión si no corresponde en ese momento.

export function spin(session: Session): Session {
  return session.phase === 'ready' ? { ...session, phase: 'spinning' } : session
}

/** El ganador se elige en este momento, al detener. */
export function stop(session: Session, randomInt: RandomInt = secureRandomInt, now: Clock = systemClock): Session {
  if (session.phase !== 'spinning') return session
  const draw = drawNext(session.draw, randomInt)
  const record = session.record && isFinished(draw) ? { ...session.record, finishedAt: now() } : session.record
  return { phase: 'winner', draw, record }
}

export function next(session: Session): Session {
  if (session.phase !== 'winner') return session
  return { ...session, phase: isFinished(session.draw) ? 'finished' : 'ready' }
}
