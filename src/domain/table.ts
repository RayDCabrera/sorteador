import { parseCsv } from './csv.ts'

export interface RowError {
  line: number
  message: string
}

export interface LoadResult<T> {
  items: T[]
  errors: RowError[]
}

export interface TableRecord<Column extends string> {
  line: number
  fields: { [K in Column]: string }
}

/** Lee un CSV que debe tener exactamente las columnas indicadas, en cualquier orden. */
export function readTable<Column extends string>(
  text: string,
  columns: readonly Column[],
): { records: TableRecord<Column>[]; errors: RowError[] } {
  const { rows, unclosedQuoteLine } = parseCsv(text)
  if (unclosedQuoteLine !== undefined) {
    return { records: [], errors: [{ line: unclosedQuoteLine, message: 'Hay una comilla sin cerrar' }] }
  }

  const [header, ...body] = rows
  const names = header?.values.map((name) => name.toLowerCase()) ?? []
  const validHeader = names.length === columns.length && columns.every((column) => names.includes(column))
  if (!validHeader) {
    const message = `La primera fila debe tener estos encabezados: ${columns.join(', ')}`
    return { records: [], errors: [{ line: header?.line ?? 1, message }] }
  }
  if (body.length === 0) {
    return { records: [], errors: [{ line: header.line, message: 'El archivo no tiene filas de datos' }] }
  }

  const records: TableRecord<Column>[] = []
  const errors: RowError[] = []
  for (const { line, values } of body) {
    if (values.length !== columns.length) {
      errors.push({ line, message: `Se esperaban ${columns.length} columnas y hay ${values.length}` })
      continue
    }
    const fields = Object.fromEntries(names.map((name, i) => [name, values[i]])) as TableRecord<Column>['fields']
    records.push({ line, fields })
  }
  return { records, errors }
}

/** Entero mayor que 0 escrito solo con dígitos; si no lo es, undefined. */
export function toPositiveInteger(value: string): number | undefined {
  if (!/^\d+$/.test(value)) return undefined
  const number = Number(value)
  return number > 0 && Number.isSafeInteger(number) ? number : undefined
}
