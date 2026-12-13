import { useEffect, useState } from 'react'
import type { PublicView } from '../../domain/publicView.ts'
import { DEFAULT_TITLE } from '../../shared/storage/savedTitle.ts'
import { CHANNEL_NAME, type Message } from '../../shared/sync/channel.ts'

export function usePublicView() {
  const [state, setState] = useState<{ view: PublicView; title: string }>({
    view: { phase: 'waiting' },
    title: DEFAULT_TITLE,
  })

  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL_NAME)
    channel.onmessage = ({ data }: MessageEvent<Message>) => {
      if (data.type === 'view') setState({ view: data.view, title: data.title })
    }
    channel.postMessage({ type: 'hello' } satisfies Message)
    return () => channel.close()
  }, [])

  return state
}
