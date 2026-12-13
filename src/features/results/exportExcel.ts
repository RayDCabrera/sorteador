import { REPORT_COLUMNS, reportDetails, reportRows } from '../../domain/report.ts'
import type { Session } from '../../domain/session.ts'

const header = (value: string) => ({ value, fontWeight: 'bold' as const })

export async function downloadExcel({ draw, record }: Session) {
  // La librería se carga recién cuando hace falta.
  const { default: writeXlsxFile } = await import('write-excel-file/browser')

  const winners = [
    REPORT_COLUMNS.map(header),
    // Todo lo que viene del CSV va como texto: Excel no lo interpreta como fórmula.
    ...reportRows(draw).map(([order, ...texts]) => [
      { value: order, type: Number },
      ...texts.map((value) => ({ value, type: String })),
    ]),
  ]
  const details = reportDetails(draw, record).map(([label, value]) => [header(label), { value, type: String }])

  await writeXlsxFile([
    { sheet: 'Ganadores', data: winners, columns: [{ width: 6 }, { width: 14 }, { width: 36 }, { width: 44 }] },
    { sheet: 'Acta', data: details, columns: [{ width: 28 }, { width: 70 }] },
  ]).toFile('ganadores.xlsx')
}
