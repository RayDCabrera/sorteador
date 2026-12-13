import { describe, expect, test } from 'vitest'
import { parseCsv } from './csv.ts'

const values = (text: string) => parseCsv(text).rows.map((row) => row.values)

describe('parseCsv', () => {
  test.each([',', ';'])('detecta el separador "%s"', (separator) => {
    expect(values(['a', 'b'].join(separator))).toEqual([['a', 'b']])
  })

  test('lee la última línea sin salto de línea', () => {
    expect(values('a,b\n1,2')).toEqual([['a', 'b'], ['1', '2']])
  })

  test('acepta finales de línea de Windows y la marca BOM de Excel', () => {
    expect(values('﻿a;b\r\n1;2\r\n')).toEqual([['a', 'b'], ['1', '2']])
  })

  test('respeta separadores y comillas dentro de un valor entre comillas', () => {
    expect(values('a,b\n1,"Pérez, Ana ""Anita"""')).toEqual([['a', 'b'], ['1', 'Pérez, Ana "Anita"']])
  })

  test('saltea filas vacías sin perder la numeración', () => {
    expect(parseCsv('a,b\n\n1,2\n,\n3,4').rows.map((row) => row.line)).toEqual([1, 3, 5])
  })

  test('informa una comilla sin cerrar', () => {
    expect(parseCsv('a,b\n1,"Ana\n2,Luis').unclosedQuoteLine).toBe(2)
  })
})
