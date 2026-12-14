import { useState } from 'react'
import { LOGO_SIZES, type LogoSize } from '../../shared/images/logoSize.ts'
import { DEFAULT_PICTURES, imageProblem, type Picture, type Pictures, type Slot } from '../../shared/images/pictures.ts'
import type { ImageUrls } from '../../shared/images/useImageUrls.ts'
import { FileButton } from './FileButton.tsx'
import { fileDrop } from './fileDrop.ts'

const SLOTS: { slot: Slot; label: string }[] = [
  { slot: 'logo', label: 'Logo (arriba del título)' },
  { slot: 'left', label: 'Imagen izquierda' },
  { slot: 'right', label: 'Imagen derecha' },
]

interface Props {
  images: Pictures
  urls: ImageUrls
  disabled: boolean
  logoSize: LogoSize
  onLogoSizeChange: (size: LogoSize) => void
  onChange: (slot: Slot, image: Picture) => void
}

export function ImagePicker({ images, urls, disabled, logoSize, onChange, onLogoSizeChange }: Props) {
  const [problem, setProblem] = useState<string | null>(null)

  function choose(slot: Slot, file: File) {
    const rejected = imageProblem(file)
    setProblem(rejected)
    if (!rejected) onChange(slot, file)
  }

  return (
    <fieldset className="picker" disabled={disabled}>
      <legend>Imágenes (PNG o JPG)</legend>
      <p className="hint">Se pueden arrastrar hasta cada fila.</p>
      {SLOTS.map(({ slot, label }) => (
        <div key={slot} className="image-row" {...(!disabled && fileDrop((file) => choose(slot, file)))}>
          <span className="thumbnail">
            {urls[slot] ? <img src={urls[slot]} alt={`Vista previa: ${label}`} /> : 'Sin imagen'}
          </span>
          <div className="image-field">
            <span>{label}</span>
            <FileButton
              text="Elegir imagen"
              label={label}
              accept="image/png,image/jpeg"
              onFile={(file) => choose(slot, file)}
            />
          </div>
          {images[slot] !== 'none' && (
            <button type="button" onClick={() => onChange(slot, 'none')}>
              Quitar
            </button>
          )}
          {DEFAULT_PICTURES[slot] === 'default' && images[slot] !== 'default' && (
            <button type="button" onClick={() => onChange(slot, 'default')}>
              Restaurar
            </button>
          )}
        </div>
      ))}
      {images.logo !== 'none' && (
        <label className="logo-size">
          Tamaño del logo{' '}
          <select value={logoSize} onChange={(event) => onLogoSizeChange(event.target.value as LogoSize)}>
            {Object.entries(LOGO_SIZES).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      )}
      {problem && (
        <p role="alert" className="warning">
          {problem}
        </p>
      )}
    </fieldset>
  )
}
