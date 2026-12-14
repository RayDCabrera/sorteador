import { REPORT_COLUMNS, reportPeriod, reportRows } from '../../domain/report.ts'
import type { Session } from '../../domain/session.ts'
import { printableColor, type Branding } from '../../shared/branding.ts'
import { LOGO_SIZES } from '../../shared/images/logoSize.ts'

const MARGIN = 15
/** Alto que ocupan juntos el inicio, el fin y las líneas de firma, en milímetros. */
const CLOSING_HEIGHT = 45

interface Header extends Branding {
  logo: Blob | null
}

export async function downloadPdf({ draw, record }: Session, { title, titleColor, logo, logoSize }: Header) {
  // Las librerías se cargan recién cuando hacen falta.
  const [{ jsPDF }, { autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')])

  const pdf = new jsPDF({ unit: 'mm', format: 'a4' })
  const width = pdf.internal.pageSize.getWidth()
  const height = pdf.internal.pageSize.getHeight()

  let top = MARGIN
  if (logo) {
    const data = new Uint8Array(await logo.arrayBuffer())
    const image = pdf.getImageProperties(data)
    // Respeta las proporciones y no se sale de los márgenes.
    const scale = Math.min(LOGO_SIZES[logoSize].mm / image.height, (width - MARGIN * 2) / image.width)
    const logoWidth = image.width * scale
    const logoHeight = image.height * scale
    pdf.addImage(data, image.fileType, (width - logoWidth) / 2, top, logoWidth, logoHeight)
    top += logoHeight + 4
  }

  pdf.setFont('helvetica', 'bold').setFontSize(18)
  const titleLines: string[] = pdf.splitTextToSize(title, width - MARGIN * 2)
  pdf.setTextColor(printableColor(titleColor)).text(titleLines, width / 2, top + 5, { align: 'center' })
  pdf.setTextColor(0)

  let end = 0
  autoTable(pdf, {
    head: [[...REPORT_COLUMNS]],
    body: reportRows(draw),
    startY: top + 8 + titleLines.length * 8,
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

  // La huella permite comprobar la lista contra el acta firmada, sin competir con el resto.
  if (record?.hash) {
    pdf.setFontSize(7).setTextColor(120)
    pdf.text(`SHA-256 de la lista de participantes: ${record.hash}`, MARGIN, end + 20)
    pdf.setFontSize(10).setTextColor(0)
  }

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
