import { DEFAULT_SLOT_COLOR, DEFAULT_TITLE, MAX_TITLE_LENGTH, THEME_TEXT, type Branding } from '../../shared/branding.ts'

interface Props {
  branding: Branding
  onChange: (changes: Partial<Branding>) => void
}

export function TitleEditor({ branding, onChange }: Props) {
  const { title, titleColor, theme, slotColor } = branding
  return (
    <fieldset className="picker">
      <legend>Título y colores</legend>
      <input
        type="text"
        className="title-input"
        aria-label="Título"
        placeholder={DEFAULT_TITLE}
        maxLength={MAX_TITLE_LENGTH}
        value={title}
        onChange={(event) => onChange({ title: event.target.value })}
      />
      <div className="color-row">
        <label className="color-field">
          Color del título
          <input type="color" value={titleColor || THEME_TEXT[theme]} onChange={(event) => onChange({ titleColor: event.target.value })} />
        </label>
        {titleColor !== '' && (
          <button type="button" onClick={() => onChange({ titleColor: '' })}>
            Color por defecto
          </button>
        )}
      </div>
      <div className="color-row">
        <label className="color-field">
          Color de la tómbola
          <input type="color" value={slotColor || DEFAULT_SLOT_COLOR} onChange={(event) => onChange({ slotColor: event.target.value })} />
        </label>
        {slotColor !== '' && (
          <button type="button" aria-label="Color por defecto de la tómbola" onClick={() => onChange({ slotColor: '' })}>
            Color por defecto
          </button>
        )}
      </div>
    </fieldset>
  )
}
