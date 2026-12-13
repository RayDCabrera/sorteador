import { expect, test } from 'vitest'
import { loadExamples } from './exampleData.ts'

test('los datos de ejemplo se cargan sin errores', async () => {
  const { participants, prizes } = await loadExamples()
  expect([...participants.errors, ...prizes.errors]).toEqual([])
  expect(participants.items.length).toBeGreaterThan(prizes.items.length)
})
