import type { Branding } from '../branding.ts'
import './images.css'

/** Logo, si hay uno elegido, y debajo el título. */
export function Heading({ logo, branding }: { logo: string | null; branding: Branding }) {
  const { title, titleColor, logoSize } = branding
  return (
    <header>
      {logo && <img className={`logo logo-${logoSize}`} src={logo} alt="Logo" />}
      <h1 style={{ color: titleColor || undefined }}>{title}</h1>
    </header>
  )
}
