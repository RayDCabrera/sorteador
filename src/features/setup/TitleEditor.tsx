import { DEFAULT_TITLE, MAX_TITLE_LENGTH } from '../../shared/storage/savedTitle.ts'

export function TitleEditor({ title, onChange }: { title: string; onChange: (title: string) => void }) {
  return (
    <fieldset className="picker">
      <legend>Título</legend>
      <input
        type="text"
        className="title-input"
        aria-label="Título"
        placeholder={DEFAULT_TITLE}
        maxLength={MAX_TITLE_LENGTH}
        value={title}
        onChange={(event) => onChange(event.target.value)}
      />
    </fieldset>
  )
}
