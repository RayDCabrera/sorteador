export function ResetMenu({ onReset }: { onReset: () => void }) {
  return (
    <details className="menu">
      <summary aria-label="Menú">⋮</summary>
      <button
        type="button"
        onClick={() => {
          if (window.confirm('¿Reiniciar el sorteo? Se borran todos los ganadores.')) onReset()
        }}
      >
        Reiniciar
      </button>
    </details>
  )
}
