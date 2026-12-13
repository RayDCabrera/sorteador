import type { LoadResult } from '../../domain/table.ts'
import { decodeText } from './decodeText.ts'
import { hashFile } from './hashFile.ts'

const MAX_ERRORS_SHOWN = 50

export interface LoadedFile<T> extends LoadResult<T> {
  fileName: string
  hash: string | null
}

interface Props<T> {
  label: string
  example: string
  summary: (items: T[]) => string
  load: (text: string) => LoadResult<T>
  file: LoadedFile<T> | null
  onLoad: (file: LoadedFile<T> | null) => void
}

export function FilePicker<T>({ label, example, summary, load, file, onLoad }: Props<T>) {
  async function read(input: HTMLInputElement) {
    const selected = input.files?.[0]
    if (!selected) return
    // Permite volver a elegir el mismo archivo después de corregirlo.
    input.value = ''
    onLoad(null)
    try {
      const bytes = await selected.arrayBuffer()
      onLoad({ fileName: selected.name, hash: await hashFile(bytes), ...load(decodeText(bytes)) })
    } catch {
      onLoad({ fileName: selected.name, hash: null, items: [], errors: [{ line: 0, message: 'No se pudo leer el archivo' }] })
    }
  }

  return (
    <fieldset className="picker">
      <legend>{label}</legend>
      <input type="file" accept=".csv,text/csv" aria-label={label} onChange={(event) => void read(event.target)} />
      <p className="hint">
        Columnas: <code>{example}</code>
      </p>

      {file && (
        <>
          <p>
            <strong>{file.fileName}</strong>: {summary(file.items)}
            {file.errors.length > 0 && `, ${file.errors.length} con error`}
          </p>
          {file.errors.length > 0 && (
            <ul className="errors">
              {file.errors.slice(0, MAX_ERRORS_SHOWN).map(({ line, message }) => (
                <li key={`${line}-${message}`}>
                  {line > 0 && `Línea ${line}: `}
                  {message}
                </li>
              ))}
              {file.errors.length > MAX_ERRORS_SHOWN && <li>y {file.errors.length - MAX_ERRORS_SHOWN} más</li>}
            </ul>
          )}
        </>
      )}
    </fieldset>
  )
}
