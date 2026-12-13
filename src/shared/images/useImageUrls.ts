import { useEffect, useState } from 'react'
import gifts from '../../assets/regalos.png'
import type { Picture, Pictures, Slot } from './pictures.ts'

function useImageUrl(image: Picture) {
  const [url, setUrl] = useState<string | null>(null)

  useEffect(() => {
    if (!(image instanceof Blob)) return
    const created = URL.createObjectURL(image)
    // Crear la URL aquí permite liberarla cuando la imagen cambia.
    // oxlint-disable-next-line react/set-state-in-effect
    setUrl(created)
    return () => URL.revokeObjectURL(created)
  }, [image])

  // Solo los costados tienen una imagen por defecto: los regalos.
  if (image === 'default') return gifts
  return image === 'none' ? null : url
}

export type ImageUrls = Record<Slot, string | null>

export function useImageUrls({ logo, left, right }: Pictures): ImageUrls {
  return { logo: useImageUrl(logo), left: useImageUrl(left), right: useImageUrl(right) }
}
