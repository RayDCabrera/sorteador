import { describe, expect, test } from 'vitest'
import { loadParticipants } from './participants.ts'

const load = (...rows: string[]) => loadParticipants(['numero,nombre,cupones', ...rows].join('\n'))

describe('loadParticipants', () => {
  test('carga filas válidas y conserva los ceros a la izquierda', () => {
    expect(load('007,Ana Ejemplo,3')).toEqual({
      items: [{ number: '007', name: 'Ana Ejemplo', coupons: 3 }],
      errors: [],
    })
  })

  test('acepta las columnas en otro orden y con punto y coma', () => {
    const { items } = loadParticipants('Nombre;Cupones;Numero\nAna Ejemplo;3;10482')
    expect(items).toEqual([{ number: '10482', name: 'Ana Ejemplo', coupons: 3 }])
  })

  test.each(['', 'abc', '0', '-1', '2.5', '1e3'])('rechaza cupones "%s"', (coupons) => {
    const { items, errors } = load(`1,Ana,${coupons}`)
    expect(items).toEqual([])
    expect(errors).toEqual([{ line: 2, message: 'los cupones deben ser un entero mayor que 0' }])
  })

  test('rechaza números repetidos e indica dónde está el primero', () => {
    const { items, errors } = load('7,Ana,1', '007,Luis,1')
    expect(items).toHaveLength(1)
    expect(errors).toEqual([{ line: 3, message: 'el número 007 ya está en la línea 2' }])
  })

  test('informa todos los problemas de una fila', () => {
    expect(load('A1,,5').errors[0].message).toBe('el número solo puede tener dígitos; falta el nombre')
  })

  test('informa filas con columnas de más o de menos', () => {
    expect(load('1,Ana', '2,Luis,1,x').errors.map((error) => error.line)).toEqual([2, 3])
  })

  test('rechaza un archivo con otros encabezados, como la cédula', () => {
    const { items, errors } = loadParticipants('numero,nombre,ci,cupones\n1,Ana,123,1')
    expect(items).toEqual([])
    expect(errors[0].message).toContain('numero, nombre, cupones')
  })

  test.each(['', 'numero,nombre,cupones'])('informa un archivo sin datos', (text) => {
    expect(loadParticipants(text).errors).toHaveLength(1)
  })
})
