import { Reel } from './Reel.tsx'

interface Props {
  length: number
  /** Número del ganador; sin él se muestran signos de pregunta. */
  number?: string
  /** Cantidad de rodillos ya frenados mientras gira; null si ninguno está girando. */
  stopped: number | null
}

export function SlotDisplay({ length, number, stopped }: Props) {
  const symbols = number === undefined ? Array<string>(length).fill('?') : [...number.padStart(length, '0')]
  const rolling = (index: number) => stopped !== null && index >= stopped
  const label = stopped !== null && stopped < length ? 'Girando' : number ? `Número ${number}` : 'Número por sortear'

  return (
    <div className="slots" role="img" aria-label={label}>
      {symbols.map((symbol, index) => (
        <Reel key={index} index={index} symbol={symbol} rolling={rolling(index)} />
      ))}
    </div>
  )
}
