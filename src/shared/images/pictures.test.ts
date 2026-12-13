import { expect, test } from 'vitest'
import { imageProblem, MAX_IMAGE_BYTES } from './pictures.ts'

test.each(['image/png', 'image/jpeg'])('acepta %s', (type) => {
  expect(imageProblem({ type, size: 100 })).toBeNull()
})

test.each(['image/svg+xml', 'image/gif', 'text/csv', ''])('rechaza el tipo "%s"', (type) => {
  expect(imageProblem({ type, size: 100 })).toContain('PNG o JPG')
})

test('rechaza una imagen demasiado pesada', () => {
  expect(imageProblem({ type: 'image/png', size: MAX_IMAGE_BYTES + 1 })).toContain('5 MB')
})
