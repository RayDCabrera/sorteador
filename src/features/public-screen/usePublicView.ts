import { useEffect, useState } from 'react'
import type { PublicView } from '../../domain/publicView.ts'
import { CHANNEL_NAME, type Message } from '../../shared/sync/channel.ts'

export function usePublicView(): PublicView {
  const [view, setView] = useState<PublicView>({ phase: 'waiting' })

  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL_NAME)
    channel.onmessage = ({ data }: MessageEvent<Message>) => {
      if (data.type === 'view') setView(data.view)
    }
    channel.postMessage({ type: 'hello' } satisfies Message)
    return () => channel.close()
  }, [])

  return view
}
