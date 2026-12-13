import { useState } from 'react'
import { loadParticipants, type Participant } from '../../domain/participants.ts'
import { loadPrizes, type Prize } from '../../domain/prizes.ts'
import type { Source } from '../../domain/session.ts'
import { ActionButton } from '../../shared/components/ActionButton.tsx'
import { FilePicker, type LoadedFile } from './FilePicker.tsx'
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

  return (
    <section className="setup">
      <h2>Preparar sorteo</h2>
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
