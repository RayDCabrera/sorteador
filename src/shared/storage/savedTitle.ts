export const DEFAULT_TITLE = 'Sorteador'
export const MAX_TITLE_LENGTH = 80

const KEY = 'sorteador.title'

export function loadTitle(): string {
  try {
    return localStorage.getItem(KEY) ?? ''
  } catch {
    return ''
  }
}

export function saveTitle(title: string) {
  try {
    localStorage.setItem(KEY, title)
  } catch {
    // Si no se puede guardar, el título dura hasta recargar.
  }
}
