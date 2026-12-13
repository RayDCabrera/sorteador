import type { ReactNode } from 'react'
import type { ImageUrls } from './useImageUrls.ts'
import './images.css'

/** Pone las dos imágenes a los costados del contenido. */
export function Flanked({ images, children }: { images: ImageUrls; children?: ReactNode }) {
  const side = (url: string | null) => <div className="side">{url && <img src={url} alt="" />}</div>
  return (
    <div className="flanked">
      {side(images.left)}
      <div>{children}</div>
      {side(images.right)}
    </div>
  )
}
