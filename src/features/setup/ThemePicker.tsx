import type { Theme } from '../../shared/branding.ts'

const OPTIONS: { value: Theme; label: string }[] = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
]

export function ThemePicker({ theme, onChange }: { theme: Theme; onChange: (theme: Theme) => void }) {
  return (
    <fieldset className="picker">
      <legend>Tema</legend>
      {OPTIONS.map(({ value, label }) => (
        <label key={value} className="mode">
          <input type="radio" name="theme" checked={theme === value} onChange={() => onChange(value)} />
          {label}
        </label>
      ))}
    </fieldset>
  )
}
