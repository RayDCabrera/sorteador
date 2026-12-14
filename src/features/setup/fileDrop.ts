import type { DragEvent } from 'react'

/** Propiedades para que un elemento acepte un archivo arrastrado, y se marque mientras está encima. */
export function fileDrop(onFile: (file: File) => void) {
  const mark = (element: Element, over: boolean) => element.classList.toggle('dragging', over)

  return {
    onDragOver: (event: DragEvent) => {
      if (!event.dataTransfer.types.includes('Files')) return
      event.preventDefault()
      mark(event.currentTarget, true)
    },
    onDragLeave: (event: DragEvent) => {
      // Pasar por encima de un hijo no es salir.
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) mark(event.currentTarget, false)
    },
    onDrop: (event: DragEvent) => {
      event.preventDefault()
      mark(event.currentTarget, false)
      const file = event.dataTransfer.files[0]
      if (file) onFile(file)
    },
  }
}
