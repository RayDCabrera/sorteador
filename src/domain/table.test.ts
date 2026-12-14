import { describe, expect, test } from 'vitest'
import { readTable } from './table.ts'

const read = (...lines: string[]) => readTable(lines.join('\n'), ['orden', 'descripcion'])
const record = { line: 2, fields: { orden: '1', descripcion: 'Licuadora' } }

describe('readTable', () => {
  test('acepta encabezados con tildes y mayúsculas', () => {
    expect(read('Orden;Descripción', '1;Licuadora')).toEqual({ records: [record], errors: [] })
  })

  test.each([
    ['orden;descripcion;;', '1;Licuadora;;'],
    ['orden;descripcion;;', '1;Licuadora'],
    ['orden;descripcion', '1;Licuadora;;'],
    [';orden;;descripcion', ';1;;Licuadora'],
  ])('ignora las columnas vacías: "%s" y "%s"', (header, row) => {
    expect(read(header, row)).toEqual({ records: [record], errors: [] })
  })

  test('rechaza una fila con datos en una columna sin encabezado', () => {
    const { records, errors } = read('orden;descripcion;;', '1;Licuadora;;sobra')
    expect(records).toEqual([])
    expect(errors).toEqual([{ line: 2, message: 'Se esperaban 2 columnas y hay 4' }])
  })
})
