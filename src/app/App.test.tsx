import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from './App.tsx'

test('muestra el nombre de la aplicación', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toContain('>Sorteador</h1>')
  expect(html).toContain('Desarrollado por Ramon D. Cabrera')
})
