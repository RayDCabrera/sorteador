import { useCallback, useEffect, useRef, useState } from 'react'
import type { Session } from '../domain/session.ts'
import { STORAGE_KEY, loadSession, parseSession, saveSession } from '../shared/storage/savedSession.ts'

export function useSession() {
  const [session, setSession] = useState(loadSession)
  const [saveFailed, setSaveFailed] = useState(false)
  // La referencia cambia al instante, así dos clics seguidos ven el mismo estado actualizado.
  const current = useRef(session)

  const update = useCallback((change: (session: Session | null) => Session | null) => {
    const value = change(current.current)
    if (value === current.current) return
    current.current = value
    setSaveFailed(!saveSession(value))
    setSession(value)
  }, [])

  // Si hay otra pestaña abierta, ambas muestran el mismo sorteo.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return
      current.current = parseSession(event.newValue)
      setSession(current.current)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return { session, update, saveFailed }
}
