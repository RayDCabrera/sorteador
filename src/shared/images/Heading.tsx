import type { LogoSize } from './logoSize.ts'
import './images.css'

interface Props {
  logo: string | null
  logoSize: LogoSize
  title: string
}

/** Logo, si hay uno elegido, y debajo el título. */
export function Heading({ logo, logoSize, title }: Props) {
  return (
    <header>
      {logo && <img className={`logo logo-${logoSize}`} src={logo} alt="Logo" />}
      <h1>{title}</h1>
    </header>
  )
}
