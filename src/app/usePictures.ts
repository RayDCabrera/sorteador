import { useEffect, useRef, useState } from 'react'
import { DEFAULT_PICTURES, type Slot, type Picture } from '../shared/images/pictures.ts'
import { loadImages, saveImage } from '../shared/storage/savedImages.ts'
import { CHANNEL_NAME, type Message } from '../shared/sync/channel.ts'

export function usePictures() {
  const [images, setImages] = useState(DEFAULT_PICTURES)
  const [loaded, setLoaded] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)
  const channelRef = useRef<BroadcastChannel>(null)

  useEffect(() => {
    void loadImages().then((saved) => {
      setImages(saved)
      setLoaded(true)
    })
  }, [])

  // Van en un mensaje aparte para no reenviarlas en cada paso del sorteo.
  useEffect(() => {
    if (!loaded) return
    const channel = new BroadcastChannel(CHANNEL_NAME)
    channelRef.current = channel
    const send = () => channel.postMessage({ type: 'images', images } satisfies Message)
    channel.onmessage = ({ data }: MessageEvent<Message>) => {
      if (data.type === 'hello') send()
      if (data.type === 'images-saved') void loadImages().then(setImages)
    }
    send()
    return () => channel.close()
  }, [images, loaded])

  async function change(side: Slot, image: Picture) {
    setImages((current) => ({ ...current, [side]: image }))
    const saved = await saveImage(side, image)
    setSaveFailed(!saved)
    // Recién ahora las otras pestañas pueden leerla.
    if (saved) channelRef.current?.postMessage({ type: 'images-saved' } satisfies Message)
  }

  return { images, loaded, saveFailed, change }
}
