import { readTable, toPositiveInteger, type LoadResult } from './table.ts'

export interface Participant {
  /** Texto, para conservar los ceros a la izquierda. */
  number: string
  name: string
  coupons: number
}

export function loadParticipants(text: string): LoadResult<Participant> {
  const { records, errors } = readTable(text, ['numero', 'nombre', 'cupones'])
  const items: Participant[] = []
  const seen = new Map<string, number>()
  let totalCoupons = 0

  for (const { line, fields } of records) {
    const { numero, nombre, cupones } = fields
    const coupons = toPositiveInteger(cupones)
    const problems: string[] = []

    if (numero === '') problems.push('falta el número')
    else if (!/^\d+$/.test(numero)) problems.push('el número solo puede tener dígitos')
    else {
      // "007" y "7" son la misma persona.
      const key = numero.replace(/^0+(?=\d)/, '')
      const firstLine = seen.get(key)
      if (firstLine === undefined) seen.set(key, line)
      else problems.push(`el número ${numero} ya está en la línea ${firstLine}`)
    }
    if (nombre === '') problems.push('falta el nombre')
    if (coupons === undefined) problems.push('los cupones deben ser un entero mayor que 0')

    if (problems.length > 0 || coupons === undefined) {
      errors.push({ line, message: problems.join('; ') })
      continue
    }
    totalCoupons += coupons
    if (!Number.isSafeInteger(totalCoupons)) {
      errors.push({ line, message: 'el total de cupones es demasiado grande' })
      break
    }
    items.push({ number: numero, name: nombre, coupons })
  }

  return { items, errors: errors.sort((a, b) => a.line - b.line) }
}
