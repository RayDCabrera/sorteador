import { useState } from 'react'
import type { Session } from '../../domain/session.ts'
import type { Branding } from '../../shared/branding.ts'
import { WinnersTable } from '../../shared/components/WinnersTable.tsx'
import { downloadExcel } from './exportExcel.ts'
import { downloadPdf } from './exportPdf.ts'

interface Props {
  session: Session
  branding: Branding
  logo: Blob | null
  onReset: () => void
}

export function ResultsScreen({ session, branding, logo, onReset }: Props) {
  const { draw } = session
  const [failed, setFailed] = useState<string | null>(null)

  async function download(format: string, create: () => Promise<void>) {
    setFailed(null)
    try {
      await create()
    } catch {
      setFailed(format)
    }
  }

  return (
    <section>
      <h2>Sorteo finalizado</h2>
      {draw.prizes.length > 0 && <p>Premios sin sortear: {draw.prizes.length}</p>}

      <button type="button" className="action" onClick={() => void download('PDF', () => downloadPdf(session, { ...branding, logo }))}>
        Descargar PDF
      </button>
      <button type="button" className="action" onClick={() => void download('Excel', () => downloadExcel(session))}>
        Descargar Excel
      </button>
      {failed && (
        <p role="alert" className="warning">
          No se pudo generar el {failed}. Probá de nuevo.
        </p>
      )}

      <WinnersTable winners={draw.winners} />

      <button
        type="button"
        className="action secondary"
        onClick={() => {
          const question = '¿Reiniciar el sorteo? Se borran todos los ganadores. Antes descargá el listado.'
          if (window.confirm(question)) onReset()
        }}
      >
        Reiniciar
      </button>
    </section>
  )
}
