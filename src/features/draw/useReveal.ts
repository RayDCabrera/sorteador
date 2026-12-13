import { useEffect, useState } from 'react'

const FIRST_STOP_MS = 700
const NEXT_STOP_MS = 500

/** Frena los rodillos de a uno, de izquierda a derecha. */
export function useReveal(length: number) {
  const [stopped, setStopped] = useState<number | null>(null)
  const revealing = stopped !== null && stopped < length

  useEffect(() => {
    if (stopped === null || stopped >= length) return
    const timer = setTimeout(() => setStopped(stopped + 1), stopped === 0 ? FIRST_STOP_MS : NEXT_STOP_MS)
    return () => clearTimeout(timer)
  }, [stopped, length])

  return { revealing, stopped, start: () => setStopped(0) }
}
