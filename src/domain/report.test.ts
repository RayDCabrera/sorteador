import { expect, test } from 'vitest'
import { reportDetails, reportPeriod, reportRows } from './report.ts'
import { spin, startSession, stop } from './session.ts'

const session = stop(
  spin(
    startSession(
      [{ number: '007', name: 'Ana', coupons: 3 }],
      [{ order: 1, description: 'Licuadora' }],
      { fileName: 'participantes.csv', hash: 'abc' },
    ),
  ),
  () => 0,
)

test('lista los ganadores conservando los ceros del número', () => {
  expect(reportRows(session.draw)).toEqual([[1, '007', 'Ana', 'Licuadora']])
})

test('indica inicio y fin, o una raya si no se registraron', () => {
  expect(reportPeriod(session.record).map(([label]) => label)).toEqual(['Inicio', 'Fin'])
  expect(reportPeriod(undefined)).toEqual([
    ['Inicio', '—'],
    ['Fin', '—'],
  ])
})

test('incluye los datos del acta', () => {
  expect(Object.fromEntries(reportDetails(session.draw, session.record))).toMatchObject({
    Participantes: '1',
    Cupones: '3',
    'Premios entregados': '1',
    'SHA-256 del archivo': 'abc',
  })
})
