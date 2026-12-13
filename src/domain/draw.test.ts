import { describe, expect, test } from 'vitest'
import { createDraw, drawNext, isFinished, pickByCoupons } from './draw.ts'
import { secureRandomInt } from './random.ts'

const ana = { number: '1', name: 'Ana', coupons: 3 }
const luis = { number: '2', name: 'Luis', coupons: 1 }
const prizes = [
  { order: 1, description: 'Licuadora' },
  { order: 2, description: 'Ventilador' },
  { order: 3, description: 'Cafetera' },
]

describe('sorteo', () => {
  test('reparte los cupones en proporción exacta', () => {
    const picks = [0, 1, 2, 3].map((ticket) => pickByCoupons([ana, luis], () => ticket).name)
    expect(picks).toEqual(['Ana', 'Ana', 'Ana', 'Luis'])
  })

  test('nadie gana dos veces y los premios salen en orden', () => {
    let state = createDraw([ana, luis], prizes)
    state = drawNext(drawNext(state))

    expect(state.winners.map((winner) => winner.prize.order)).toEqual([1, 2])
    expect(new Set(state.winners.map((winner) => winner.participant)).size).toBe(2)
    expect(isFinished(state)).toBe(true)
    expect(drawNext(state)).toBe(state)
  })

  test('no modifica el estado anterior', () => {
    const state = createDraw([ana, luis], prizes)
    drawNext(state)
    expect(state).toEqual(createDraw([ana, luis], prizes))
  })
})

describe('secureRandomInt', () => {
  test('se mantiene en el rango y alcanza todos los valores', () => {
    const seen = new Set(Array.from({ length: 500 }, () => secureRandomInt(5)))
    expect([...seen].sort()).toEqual([0, 1, 2, 3, 4])
  })

  test.each([0, -1, 1.5])('rechaza el máximo %s', (max) => {
    expect(() => secureRandomInt(max)).toThrow(RangeError)
  })
})
