import { expect, test } from 'vitest'
import { hashFile } from './hashFile.ts'

test('calcula el SHA-256 igual que sha256sum', async () => {
  expect(await hashFile(new TextEncoder().encode('abc').buffer)).toBe(
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  )
})
