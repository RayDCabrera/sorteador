/** Devuelve un entero al azar entre 0 y max - 1. */
export type RandomInt = (max: number) => number

const TWO_32 = 2 ** 32
const TWO_53 = 2 ** 53

export const secureRandomInt: RandomInt = (max) => {
  if (!Number.isSafeInteger(max) || max <= 0) throw new RangeError(`Máximo inválido: ${max}`)

  // Se descartan los valores del tramo final para que todos tengan la misma probabilidad.
  const limit = TWO_53 - (TWO_53 % max)
  const buffer = new Uint32Array(2)
  let value: number
  do {
    crypto.getRandomValues(buffer)
    value = (buffer[0] & 0x1fffff) * TWO_32 + buffer[1]
  } while (value >= limit)

  return value % max
}
