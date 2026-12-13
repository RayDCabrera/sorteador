import type { Mode } from '../../shared/storage/savedMode.ts'

const OPTIONS: { value: Mode; label: string }[] = [
  { value: 'single', label: 'Una pantalla' },
  { value: 'dual', label: 'Dos pantallas' },
]

export function ModePicker({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
  return (
    <fieldset className="picker">
      <legend>Modo</legend>
      {OPTIONS.map(({ value, label }) => (
        <label key={value} className="mode">
          <input type="radio" name="mode" checked={mode === value} onChange={() => onChange(value)} />
          {label}
        </label>
      ))}
    </fieldset>
  )
}
