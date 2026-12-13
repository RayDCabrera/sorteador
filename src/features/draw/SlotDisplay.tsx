interface Props {
  length: number
  /** Número del ganador; sin él se muestran signos de pregunta. */
  number?: string
}

export function SlotDisplay({ length, number }: Props) {
  const symbols = number === undefined ? Array<string>(length).fill('?') : [...number.padStart(length, '0')]
  return (
    <div className="slots" role="img" aria-label={number ? `Número ${number}` : 'Número por sortear'}>
      {symbols.map((symbol, index) => (
        <span className="slot" key={index}>
          {symbol}
        </span>
      ))}
    </div>
  )
}
