import { useEffect, useState } from 'react'
import type { PublicView } from '../../domain/publicView.ts'
import { DEFAULT_PICTURES, type Pictures } from '../../shared/images/pictures.ts'
import { DEFAULT_LOGO_SIZE, type LogoSize } from '../../shared/images/logoSize.ts'
import { DEFAULT_TITLE } from '../../shared/storage/savedTitle.ts'
import { CHANNEL_NAME, type Message } from '../../shared/sync/channel.ts'

export function usePublicView() {
  const [state, setState] = useState<{ view: PublicView; title: string; logoSize: LogoSize }>({
    view: { phase: 'waiting' },
    title: DEFAULT_TITLE,
    logoSize: DEFAULT_LOGO_SIZE,
  })

  const [images, setImages] = useState<Pictures>(DEFAULT_PICTURES)

  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL_NAME)
    channel.onmessage = ({ data }: MessageEvent<Message>) => {
      if (data.type === 'view') setState({ view: data.view, title: data.title, logoSize: data.logoSize })
      if (data.type === 'images') setImages(data.images)
    }
    channel.postMessage({ type: 'hello' } satisfies Message)
    return () => channel.close()
  }, [])

  return { ...state, images }
}
