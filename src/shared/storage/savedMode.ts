export type Mode = 'single' | 'dual'

const KEY = 'sorteador.mode'

export function loadMode(): Mode {
  try {
    return localStorage.getItem(KEY) === 'dual' ? 'dual' : 'single'
  } catch {
    return 'single'
  }
}

export function saveMode(mode: Mode) {
  try {
    localStorage.setItem(KEY, mode)
  } catch {
    // Si no se puede guardar, el modo dura hasta recargar.
  }
}
