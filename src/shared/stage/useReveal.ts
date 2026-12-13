import { useEffect, useState } from 'react'
import type { StageView } from '../../domain/publicView.ts'

const FIRST_STOP_MS = 700
const NEXT_STOP_MS = 500

/**
 * Cuando se pasa de girando a ganador, frena los rodillos de a uno.
 * Si la pantalla se abre con el ganador ya elegido, lo muestra directamente.
 */
export function useReveal(phase: StageView['phase'] | undefined, length: number) {
  const [previous, setPrevious] = useState(phase)
  const [stopped, setStopped] = useState<number | null>(null)

  // Se ajusta durante el render para que el nombre no llegue a verse antes de tiempo.
  if (phase !== previous) {
    setPrevious(phase)
    setStopped(previous === 'spinning' && phase === 'winner' ? 0 : null)
  }

  const revealing = stopped !== null && stopped < length

  useEffect(() => {
    if (stopped === null || stopped >= length) return
    const timer = setTimeout(() => setStopped(stopped + 1), stopped === 0 ? FIRST_STOP_MS : NEXT_STOP_MS)
    return () => clearTimeout(timer)
  }, [stopped, length])

  return { revealing, stopped: phase === 'spinning' ? 0 : revealing ? stopped : null }
}
