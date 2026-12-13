import { useEffect, useState } from 'react'
import { DEFAULT_PICTURES, type Slot, type Picture } from '../shared/images/pictures.ts'
import { loadImages, saveImage } from '../shared/storage/savedImages.ts'
import { CHANNEL_NAME, type Message } from '../shared/sync/channel.ts'

export function usePictures() {
  const [images, setImages] = useState(DEFAULT_PICTURES)
  const [loaded, setLoaded] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)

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
    const send = () => channel.postMessage({ type: 'images', images } satisfies Message)
    channel.onmessage = ({ data }: MessageEvent<Message>) => {
      if (data.type === 'hello') send()
    }
    send()
    return () => channel.close()
  }, [images, loaded])

  async function change(side: Slot, image: Picture) {
    setImages((current) => ({ ...current, [side]: image }))
    setSaveFailed(!(await saveImage(side, image)))
  }

  return { images, loaded, saveFailed, change }
}
