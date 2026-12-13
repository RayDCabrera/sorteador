import { createDraw, drawNext, isFinished, type DrawState } from './draw.ts'
import type { Participant } from './participants.ts'
import type { Prize } from './prizes.ts'
import { secureRandomInt, type RandomInt } from './random.ts'

/** Momento del sorteo en que está la pantalla. */
export type Phase = 'ready' | 'spinning' | 'winner' | 'finished'

export interface Session {
  phase: Phase
  draw: DrawState
}

export function startSession(participants: Participant[], prizes: Prize[]): Session {
  return { phase: 'ready', draw: createDraw(participants, prizes) }
}

// Cada paso devuelve la misma sesión si no corresponde en ese momento.

export function spin(session: Session): Session {
  return session.phase === 'ready' ? { ...session, phase: 'spinning' } : session
}

/** El ganador se elige en este momento, al detener. */
export function stop(session: Session, randomInt: RandomInt = secureRandomInt): Session {
  if (session.phase !== 'spinning') return session
  return { phase: 'winner', draw: drawNext(session.draw, randomInt) }
}

export function next(session: Session): Session {
  if (session.phase !== 'winner') return session
  return { ...session, phase: isFinished(session.draw) ? 'finished' : 'ready' }
}
