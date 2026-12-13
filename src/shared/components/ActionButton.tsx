interface Props {
  label: string
  onClick: () => void
  disabled?: boolean
}

export function ActionButton({ label, onClick, disabled }: Props) {
  return (
    <button
      type="button"
      className="action"
      disabled={disabled}
      // El segundo clic de un doble clic caería en el botón siguiente: se ignora.
      onClick={(event) => {
        if (event.detail <= 1) onClick()
      }}
    >
      {label}
    </button>
  )
}
