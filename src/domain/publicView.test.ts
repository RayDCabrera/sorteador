import { describe, expect, test } from 'vitest'
import { toPublicView } from './publicView.ts'
import { next, spin, startSession, stop } from './session.ts'

const participants = [
  { number: '7', name: 'Ana', coupons: 1 },
  { number: '10482', name: 'Luis', coupons: 1 },
]
const prizes = [{ order: 1, description: 'Licuadora' }]
const start = startSession(participants, prizes)

describe('toPublicView', () => {
  test('sin sorteo, el público espera', () => {
    expect(toPublicView(null)).toEqual({ phase: 'waiting' })
  })

  test('no adelanta nada ni entrega la lista de participantes', () => {
    const view = toPublicView(spin(start))
    expect(view).toMatchObject({ phase: 'spinning', prize: 'Licuadora', length: 5, recent: [] })
    expect(JSON.stringify(view)).not.toMatch(/Ana|Luis/)
  })

  test('al terminar, el público recibe solo los últimos 10', () => {
    const many = Array.from({ length: 12 }, (_, i) => ({ number: `${i + 1}`, name: `P${i + 1}`, coupons: 1 }))
    let session = startSession(
      many,
      many.map((_, i) => ({ order: i + 1, description: 'Premio' })),
    )
    while (session.phase !== 'finished') session = next(stop(spin(session), () => 0))

    const view = toPublicView(session)
    expect(view.phase === 'finished' && view.winners.map((w) => w.prize.order)).toEqual([3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
  })

  test('muestra al ganador y después los resultados', () => {
    const winner = stop(spin(start), () => 0)
    expect(toPublicView(winner)).toMatchObject({ phase: 'winner', winner: { number: '7', name: 'Ana' } })
    expect(toPublicView(next(winner))).toMatchObject({ phase: 'finished', winners: [{ prize: prizes[0] }] })
  })
})
