import type { ReactNode } from 'react'
import type { Mode } from '../../shared/storage/savedMode.ts'

const OPTIONS: { value: Mode; label: string }[] = [
  { value: 'single', label: 'Una pantalla' },
  { value: 'dual', label: 'Dos pantallas' },
]

interface Props {
  mode: Mode
  onChange: (mode: Mode) => void
  /** Lo que depende del modo elegido, como abrir la pantalla del público. */
  children?: ReactNode
}

export function ModePicker({ mode, onChange, children }: Props) {
  return (
    <fieldset className="picker">
      <legend>Modo</legend>
      {OPTIONS.map(({ value, label }) => (
        <label key={value} className="mode">
          <input type="radio" name="mode" checked={mode === value} onChange={() => onChange(value)} />
          {label}
        </label>
      ))}
      {children}
    </fieldset>
  )
}
