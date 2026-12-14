interface Props {
  text: string
  /** Nombre accesible: dice para qué es el archivo. */
  label: string
  accept: string
  onFile: (file: File) => void
}

/** El control nativo dice que no hay archivo aunque ya esté cargado, así que queda oculto. */
export function FileButton({ text, label, accept, onFile }: Props) {
  return (
    <label className="file-button">
      <input
        type="file"
        accept={accept}
        aria-label={label}
        onChange={({ target }) => {
          const file = target.files?.[0]
          // Permite volver a elegir el mismo archivo después de corregirlo.
          target.value = ''
          if (file) onFile(file)
        }}
      />
      <span>{text}</span>
    </label>
  )
}
