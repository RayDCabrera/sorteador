import { expect, test } from 'vitest'
import { decodeText } from './decodeText.ts'

test('lee las tildes y la ñ en UTF-8', () => {
  expect(decodeText(new TextEncoder().encode('Muñoz Pérez').buffer)).toBe('Muñoz Pérez')
})

test('lee las tildes y la ñ guardadas por Excel en Windows-1252', () => {
  const bytes = new Uint8Array([0x4d, 0x75, 0xf1, 0x6f, 0x7a, 0x20, 0x50, 0xe9, 0x72, 0x65, 0x7a])
  expect(decodeText(bytes.buffer)).toBe('Muñoz Pérez')
})
