import type { LoadResult } from '../../domain/table.ts'
import { decodeText } from './decodeText.ts'
import { hashFile } from './hashFile.ts'

export interface LoadedFile<T> extends LoadResult<T> {
  fileName: string
  hash: string | null
}

export async function loadFile<T>(
  fileName: string,
  bytes: ArrayBuffer,
  load: (text: string) => LoadResult<T>,
): Promise<LoadedFile<T>> {
  return { fileName, hash: await hashFile(bytes), ...load(decodeText(bytes)) }
}
