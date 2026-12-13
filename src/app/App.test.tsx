import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from './App.tsx'

test('muestra el nombre de la aplicación', () => {
  expect(renderToStaticMarkup(<App />)).toContain('<h1>Sorteador</h1>')
})
