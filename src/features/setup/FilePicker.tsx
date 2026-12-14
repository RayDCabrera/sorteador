import type { LoadResult } from '../../domain/table.ts'
import { FileButton } from './FileButton.tsx'
import { fileDrop } from './fileDrop.ts'
import { loadFile, type LoadedFile } from './loadFile.ts'

const MAX_ERRORS_SHOWN = 50

interface Props<T> {
  label: string
  example: string
  summary: (items: T[]) => string
  load: (text: string) => LoadResult<T>
  file: LoadedFile<T> | null
  onLoad: (file: LoadedFile<T> | null) => void
}

export function FilePicker<T>({ label, example, summary, load, file, onLoad }: Props<T>) {
  async function read(selected: File) {
    onLoad(null)
    try {
      onLoad(await loadFile(selected.name, await selected.arrayBuffer(), load))
    } catch {
      onLoad({ fileName: selected.name, hash: null, items: [], errors: [{ line: 0, message: 'No se pudo leer el archivo' }] })
    }
  }

  return (
    <fieldset className="picker" {...fileDrop((dropped) => void read(dropped))}>
      <legend>{label}</legend>
      <FileButton text="Elegir CSV" label={label} accept=".csv,text/csv" onFile={(selected) => void read(selected)} />
      <span className="drop-hint">o arrastralo acá</span>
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
