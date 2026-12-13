import { useEffect, useState } from 'react'
import type { PublicView } from '../../domain/publicView.ts'
import { DEFAULT_PICTURES, type Pictures } from '../../shared/images/pictures.ts'
import { DEFAULT_TITLE, DEFAULT_TITLE_COLOR, type Branding } from '../../shared/branding.ts'
import { DEFAULT_LOGO_SIZE } from '../../shared/images/logoSize.ts'
import { CHANNEL_NAME, type Message } from '../../shared/sync/channel.ts'

export function usePublicView() {
  const [state, setState] = useState<{ view: PublicView; branding: Branding }>({
    view: { phase: 'waiting' },
    branding: { title: DEFAULT_TITLE, titleColor: DEFAULT_TITLE_COLOR, logoSize: DEFAULT_LOGO_SIZE },
  })
  const [images, setImages] = useState<Pictures>(DEFAULT_PICTURES)

  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL_NAME)
    channel.onmessage = ({ data }: MessageEvent<Message>) => {
      if (data.type === 'view') setState({ view: data.view, branding: data.branding })
      if (data.type === 'images') setImages(data.images)
    }
    channel.postMessage({ type: 'hello' } satisfies Message)
    return () => channel.close()
  }, [])

  return { ...state, images }
}
