export interface CsvRow {
  /** Línea del archivo donde empieza la fila, contando desde 1. */
  line: number
  values: string[]
}

export interface CsvResult {
  rows: CsvRow[]
  /** Línea donde se abrió una comilla que nunca se cerró. */
  unclosedQuoteLine?: number
}

/** El separador es el que más aparece en la primera línea (los encabezados). */
function detectDelimiter(text: string): ',' | ';' {
  const header = text.split(/\r\n|\r|\n/, 1)[0] ?? ''
  return header.split(';').length > header.split(',').length ? ';' : ','
}

export function parseCsv(input: string): CsvResult {
  const text = input.replace(/^﻿/, '')
  const delimiter = detectDelimiter(text)
  const rows: CsvRow[] = []
  let values: string[] = []
  let value = ''
  let quoted = false
  let line = 1
  let rowLine = 1
  let quoteLine = 1

  const endRow = () => {
    values.push(value.trim())
    if (values.some((v) => v !== '')) rows.push({ line: rowLine, values })
    values = []
    value = ''
  }

  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    const isBreak = char === '\n' || (char === '\r' && text[i + 1] !== '\n')

    if (quoted) {
      if (char !== '"') value += char
      else if (text[i + 1] === '"') value += text[++i]
      else quoted = false
      if (isBreak) line++
    } else if (char === '"' && value.trim() === '') {
      quoted = true
      quoteLine = line
      value = ''
    } else if (char === delimiter) {
      values.push(value.trim())
      value = ''
    } else if (isBreak) {
      endRow()
      rowLine = ++line
    } else if (char !== '\r') {
      value += char
    }
  }

  if (quoted) return { rows, unclosedQuoteLine: quoteLine }

  // La última fila se lee aunque el archivo no termine con salto de línea.
  endRow()
  return { rows }
}
