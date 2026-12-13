// Los mismos archivos de la carpeta ejemplos/, con datos inventados.
import participantsCsv from '../../../ejemplos/participantes.csv?raw'
import prizesCsv from '../../../ejemplos/premios.csv?raw'
import { loadParticipants } from '../../domain/participants.ts'
import { loadPrizes } from '../../domain/prizes.ts'
import { loadFile } from './loadFile.ts'

const bytes = (text: string) => new TextEncoder().encode(text).buffer

export async function loadExamples() {
  const [participants, prizes] = await Promise.all([
    loadFile('participantes.csv (ejemplo)', bytes(participantsCsv), loadParticipants),
    loadFile('premios.csv (ejemplo)', bytes(prizesCsv), loadPrizes),
  ])
  return { participants, prizes }
}
