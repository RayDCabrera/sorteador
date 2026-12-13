/** SHA-256 en hexadecimal. Sirve para comprobar después que el archivo no cambió. */
export async function hashFile(bytes: ArrayBuffer): Promise<string | null> {
  // crypto.subtle solo existe en páginas seguras (https o localhost).
  if (!globalThis.crypto?.subtle) return null
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}
