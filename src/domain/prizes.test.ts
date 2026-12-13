import { describe, expect, test } from 'vitest'
import { loadPrizes } from './prizes.ts'

describe('loadPrizes', () => {
  test('carga los premios en el orden del archivo', () => {
    expect(loadPrizes('orden,descripcion\n1,Licuadora\n2,Licuadora').items).toEqual([
      { order: 1, description: 'Licuadora' },
      { order: 2, description: 'Licuadora' },
    ])
  })

  test('rechaza un orden repetido o que retrocede', () => {
    const { errors } = loadPrizes('orden,descripcion\n2,A\n2,B\n1,C')
    expect(errors.map((error) => error.line)).toEqual([3, 4])
  })

  test('rechaza una descripción vacía', () => {
    expect(loadPrizes('orden,descripcion\n1,').errors).toEqual([{ line: 2, message: 'falta la descripción' }])
  })
})
