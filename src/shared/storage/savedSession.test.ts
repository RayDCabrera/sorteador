import { describe, expect, test } from 'vitest'
import { spin, startSession } from '../../domain/session.ts'
import { parseSession } from './savedSession.ts'

const session = startSession(
  [{ number: '1', name: 'Ana', coupons: 1 }],
  [{ order: 1, description: 'Licuadora' }],
  { fileName: 'participantes.csv', hash: 'abc' },
)

describe('parseSession', () => {
  test('recupera lo guardado', () => {
    expect(parseSession(JSON.stringify(session))).toEqual(session)
  })

  test('si se recargó girando, vuelve a estar listo', () => {
    expect(parseSession(JSON.stringify(spin(session)))).toEqual(session)
  })

  test.each([null, '', '{', '{}', 'null', '{"phase":"otra","draw":{}}'])('ignora %s', (text) => {
    expect(parseSession(text)).toBeNull()
  })
})
