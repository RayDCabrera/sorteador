import { describe, expect, test } from 'vitest'
import { next, spin, startSession, stop } from './session.ts'

const participants = [
  { number: '1', name: 'Ana', coupons: 1 },
  { number: '2', name: 'Luis', coupons: 1 },
]
const prizes = [{ order: 1, description: 'Licuadora' }]
const first = () => 0

describe('sesión de sorteo', () => {
  test('recorre listo, girando, ganador y final', () => {
    const spinning = spin(startSession(participants, prizes))
    const winner = stop(spinning, first)
    const finished = next(winner)

    expect([spinning.phase, winner.phase, finished.phase]).toEqual(['spinning', 'winner', 'finished'])
    expect(finished.draw.winners).toHaveLength(1)
  })

  test('registra el archivo, los totales y las fechas', () => {
    const source = { fileName: 'participantes.csv', hash: 'abc' }
    const start = startSession(participants, prizes, source, () => 'inicio')
    const end = next(stop(spin(start), first, () => 'fin'))

    expect(end.record).toEqual({
      ...source,
      participants: 2,
      coupons: 2,
      startedAt: 'inicio',
      finishedAt: 'fin',
    })
  })

  test('detener dos veces no sortea dos veces', () => {
    const winner = stop(spin(startSession(participants, prizes)), first)
    expect(stop(winner, first)).toBe(winner)
  })

  test('no se puede detener sin haber sorteado', () => {
    const ready = startSession(participants, prizes)
    expect(stop(ready, first)).toBe(ready)
    expect(next(ready)).toBe(ready)
  })
})
