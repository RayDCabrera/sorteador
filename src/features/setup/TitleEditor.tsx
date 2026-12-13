import { DEFAULT_TITLE, DEFAULT_TITLE_COLOR, MAX_TITLE_LENGTH, type Branding } from '../../shared/branding.ts'

interface Props {
  branding: Branding
  onChange: (changes: Partial<Branding>) => void
}

export function TitleEditor({ branding, onChange }: Props) {
  const { title, titleColor } = branding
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
        onChange={(event) => onChange({ title: event.target.value })}
      />
      <label className="title-color">
        Color del título
        <input type="color" value={titleColor} onChange={(event) => onChange({ titleColor: event.target.value })} />
      </label>
      {titleColor !== DEFAULT_TITLE_COLOR && (
        <button type="button" onClick={() => onChange({ titleColor: DEFAULT_TITLE_COLOR })}>
          Volver a negro
        </button>
      )}
    </fieldset>
  )
}
