import type { DrawState } from './draw.ts'
import type { DrawRecord } from './session.ts'

export const REPORT_COLUMNS = ['#', 'Número', 'Nombre', 'Premio'] as const

/** Filas del listado de ganadores, iguales para la hoja impresa y el Excel. */
export function reportRows({ winners }: DrawState): [number, string, string, string][] {
  return winners.map(({ participant, prize }) => [
    prize.order,
    participant.number,
    participant.name,
    prize.description,
  ])
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('es', { dateStyle: 'long', timeStyle: 'medium' })

/** Inicio y fin del sorteo. Un sorteo guardado por una versión anterior no los tiene. */
export function reportPeriod(record?: DrawRecord): [string, string][] {
  return [
    ['Inicio', record ? formatDate(record.startedAt) : '—'],
    ['Fin', record?.finishedAt ? formatDate(record.finishedAt) : '—'],
  ]
}

/** Datos completos del sorteo, para la hoja "Acta" del Excel. */
export function reportDetails({ prizes, winners }: DrawState, record?: DrawRecord): [string, string][] {
  const details: [string, string][] = [
    ['Premios entregados', String(winners.length)],
    ['Premios sin sortear', String(prizes.length)],
  ]
  if (!record) return details

  return [
    ...reportPeriod(record),
    ['Participantes', String(record.participants)],
    ['Cupones', String(record.coupons)],
    ...details,
    ['Archivo de participantes', record.fileName],
    ['SHA-256 del archivo', record.hash ?? 'No disponible'],
  ]
}
