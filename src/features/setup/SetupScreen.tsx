import { useEffect, useState } from 'react'
import { loadParticipants, type Participant } from '../../domain/participants.ts'
import { loadPrizes, type Prize } from '../../domain/prizes.ts'
import type { Source } from '../../domain/session.ts'
import { ActionButton } from '../../shared/components/ActionButton.tsx'
import { loadExamples } from './exampleData.ts'
import { FilePicker } from './FilePicker.tsx'
import type { LoadedFile } from './loadFile.ts'
import './setup.css'

interface Props {
  onStart: (participants: Participant[], prizes: Prize[], source: Source) => void
}

const totalCoupons = (participants: Participant[]) => participants.reduce((sum, p) => sum + p.coupons, 0)

export function SetupScreen({ onStart }: Props) {
  const [participants, setParticipants] = useState<LoadedFile<Participant> | null>(null)
  const [prizes, setPrizes] = useState<LoadedFile<Prize> | null>(null)

  const ready = participants?.errors.length === 0 && prizes?.errors.length === 0
  const extraPrizes = ready ? prizes.items.length - participants.items.length : 0

  // Si un archivo se suelta fuera de su lugar, el navegador lo abriría y se perdería lo cargado.
  useEffect(() => {
    const ignore = (event: DragEvent) => {
      if (event.dataTransfer?.types.includes('Files')) event.preventDefault()
    }
    window.addEventListener('dragover', ignore)
    window.addEventListener('drop', ignore)
    return () => {
      window.removeEventListener('dragover', ignore)
      window.removeEventListener('drop', ignore)
    }
  }, [])

  async function fillExamples() {
    const examples = await loadExamples()
    setParticipants(examples.participants)
    setPrizes(examples.prizes)
  }

  return (
    <section className="setup">
      <p className="examples">
        <button type="button" onClick={() => void fillExamples()}>
          Probar con datos de ejemplo
        </button>
      </p>
      <FilePicker
        label="Participantes"
        example="numero,nombre,cupones"
        summary={(items) => `${items.length} participantes, ${totalCoupons(items)} cupones`}
        load={loadParticipants}
        file={participants}
        onLoad={setParticipants}
      />
      <FilePicker
        label="Premios"
        example="orden,descripcion"
        summary={(items) => `${items.length} premios`}
        load={loadPrizes}
        file={prizes}
        onLoad={setPrizes}
      />
      {extraPrizes > 0 && (
        <p role="alert">Hay más premios que participantes: {extraPrizes} quedarán sin sortear.</p>
      )}
      <ActionButton
        label="Iniciar sorteo"
        disabled={!ready}
        onClick={() => {
          if (ready) onStart(participants.items, prizes.items, { fileName: participants.fileName, hash: participants.hash })
        }}
      />
    </section>
  )
}
