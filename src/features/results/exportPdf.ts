import { REPORT_COLUMNS, reportPeriod, reportRows } from '../../domain/report.ts'
import type { Session } from '../../domain/session.ts'

const MARGIN = 15
/** Alto que ocupan juntos el inicio, el fin y las líneas de firma, en milímetros. */
const CLOSING_HEIGHT = 45

export async function downloadPdf({ draw, record }: Session, title: string) {
  // Las librerías se cargan recién cuando hacen falta.
  const [{ jsPDF }, { autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')])

  const pdf = new jsPDF({ unit: 'mm', format: 'a4' })
  const width = pdf.internal.pageSize.getWidth()
  const height = pdf.internal.pageSize.getHeight()

  pdf.setFont('helvetica', 'bold').setFontSize(18)
  const titleLines: string[] = pdf.splitTextToSize(title, width - MARGIN * 2)
  pdf.text(titleLines, width / 2, MARGIN + 5, { align: 'center' })

  let end = 0
  autoTable(pdf, {
    head: [[...REPORT_COLUMNS]],
    body: reportRows(draw),
    startY: MARGIN + 8 + titleLines.length * 8,
    margin: MARGIN,
    theme: 'grid',
    rowPageBreak: 'avoid',
    styles: { fontSize: 10, textColor: 0, lineColor: 0, lineWidth: 0.2 },
    headStyles: { fillColor: 230, fontStyle: 'bold' },
    columnStyles: { 0: { cellWidth: 14 }, 1: { cellWidth: 25 } },
    didDrawPage: ({ cursor }) => {
      end = cursor?.y ?? end
    },
  })

  if (end + CLOSING_HEIGHT > height - MARGIN) {
    pdf.addPage()
    end = MARGIN
  }

  pdf.setFont('helvetica', 'normal').setFontSize(10)
  reportPeriod(record).forEach(([label, value], index) => {
    pdf.text(`${label}: ${value}`, MARGIN, end + 8 + index * 6)
  })

  const lineY = end + CLOSING_HEIGHT - 5
  const lineWidth = 70
  for (const [label, x] of [
    ['Firma del responsable', MARGIN],
    ['Firma del testigo', width - MARGIN - lineWidth],
  ] as const) {
    pdf.line(x, lineY, x + lineWidth, lineY)
    pdf.text(label, x + lineWidth / 2, lineY + 5, { align: 'center' })
  }

  const pages = pdf.getNumberOfPages()
  for (let page = 1; page <= pages; page++) {
    pdf.setPage(page).setFontSize(8)
    pdf.text(`Hoja ${page} de ${pages}`, width - MARGIN, height - 8, { align: 'right' })
  }

  pdf.save('ganadores.pdf')
}
