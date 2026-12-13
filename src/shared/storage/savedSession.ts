import type { Session } from '../../domain/session.ts'

export const STORAGE_KEY = 'sorteador.session.v1'

export function parseSession(text: string | null): Session | null {
  if (text === null) return null
  try {
    const session = JSON.parse(text) as Session
    const { draw, phase } = session
    const valid =
      ['ready', 'spinning', 'winner', 'finished'].includes(phase) &&
      Array.isArray(draw.remaining) &&
      Array.isArray(draw.prizes) &&
      Array.isArray(draw.winners)
    if (!valid) return null
    // Al detener se elige el ganador: si se recargó girando, no se había sorteado nada.
    return phase === 'spinning' ? { ...session, phase: 'ready' } : session
  } catch {
    return null
  }
}

export function loadSession(): Session | null {
  try {
    return parseSession(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

/** Devuelve false si el navegador no permitió guardar. */
export function saveSession(session: Session | null): boolean {
  try {
    if (session === null) localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    return true
  } catch {
    return false
  }
}
