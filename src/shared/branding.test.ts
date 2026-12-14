import { expect, test } from 'vitest'
import { bulbColor, printableColor } from './branding.ts'

test.each(['', '#ffffff', '#ffc83d', 'rojo'])('en papel, "%s" se imprime en negro', (color) => {
  expect(printableColor(color)).toBe('#000000')
})

test.each(['#0a6b3d', '#d7263d', '#1b1f4a'])('en papel se respeta %s', (color) => {
  expect(printableColor(color)).toBe(color)
})

test('las bombillas contrastan con un mueble muy claro', () => {
  expect(bulbColor('')).toBe('#ffffff')
  expect(bulbColor('#d7263d')).toBe('#ffffff')
  expect(bulbColor('#ffffff')).toBe('#1b1f4a')
})
