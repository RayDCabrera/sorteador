import { readTable, toPositiveInteger, type LoadResult } from './table.ts'

export interface Prize {
  order: number
  description: string
}

export function loadPrizes(text: string): LoadResult<Prize> {
  const { records, errors } = readTable(text, ['orden', 'descripcion'])
  const items: Prize[] = []
  let previous = 0

  for (const { line, fields } of records) {
    const order = toPositiveInteger(fields.orden)
    const problems: string[] = []

    if (order === undefined) problems.push('el orden debe ser un entero mayor que 0')
    else if (order <= previous) problems.push(`el orden debe ser mayor que el anterior (${previous})`)
    else previous = order
    if (fields.descripcion === '') problems.push('falta la descripción')

    if (problems.length > 0 || order === undefined) errors.push({ line, message: problems.join('; ') })
    else items.push({ order, description: fields.descripcion })
  }

  return { items, errors: errors.sort((a, b) => a.line - b.line) }
}
