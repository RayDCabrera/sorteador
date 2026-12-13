/** El 0 se repite al final para que la vuelta no tenga saltos. */
const STRIP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0]

interface Props {
  rolling: boolean
  symbol: string
  index: number
}

export function Reel({ rolling, symbol, index }: Props) {
  return (
    <span className="reel">
      {rolling ? (
        // El desfase negativo hace que cada rodillo muestre cifras distintas.
        <span className="reel-strip" style={{ animationDelay: `${index * -0.13}s` }}>
          {STRIP.map((digit, position) => (
            <span className="reel-symbol" key={position}>
              {digit}
            </span>
          ))}
        </span>
      ) : (
        <span className="reel-symbol reel-landed" key={symbol}>
          {symbol}
        </span>
      )}
    </span>
  )
}
