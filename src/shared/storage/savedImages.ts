import { DEFAULT_PICTURES, type Slot, type Picture, type Pictures } from '../images/pictures.ts'

// Las imágenes van en IndexedDB porque en localStorage no hay lugar para archivos.
const DATABASE = 'sorteador'
const STORE = 'images'

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await open()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE, mode)
      const request = action(transaction.objectStore(STORE))
      transaction.oncomplete = () => resolve(request.result)
      transaction.onabort = () => reject(transaction.error)
    })
  } finally {
    database.close()
  }
}

export async function loadImages(): Promise<Pictures> {
  try {
    const read = (side: Slot) => run<Picture | undefined>('readonly', (store) => store.get(side))
    const [logo, left, right] = await Promise.all([read('logo'), read('left'), read('right')])
    return {
      logo: logo ?? DEFAULT_PICTURES.logo,
      left: left ?? DEFAULT_PICTURES.left,
      right: right ?? DEFAULT_PICTURES.right,
    }
  } catch {
    return DEFAULT_PICTURES
  }
}

/** Devuelve false si el navegador no permitió guardar. */
export async function saveImage(side: Slot, image: Picture): Promise<boolean> {
  try {
    await run('readwrite', (store) => store.put(image, side))
    return true
  } catch {
    return false
  }
}
