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

  test('muestra al ganador y después los resultados', () => {
    const winner = stop(spin(start), () => 0)
    expect(toPublicView(winner)).toMatchObject({ phase: 'winner', winner: { number: '7', name: 'Ana' } })
    expect(toPublicView(next(winner))).toMatchObject({ phase: 'finished', winners: [{ prize: prizes[0] }] })
  })
})
