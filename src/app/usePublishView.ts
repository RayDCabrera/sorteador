import { useEffect } from 'react'
import type { PublicView } from '../domain/publicView.ts'
import type { LogoSize } from '../shared/images/logoSize.ts'
import { CHANNEL_NAME, type Message } from '../shared/sync/channel.ts'

/** Envía la vista cada vez que cambia, y también cuando la pantalla del público la pide. */
export function usePublishView(view: PublicView, title: string, logoSize: LogoSize) {
  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL_NAME)
    const send = () => channel.postMessage({ type: 'view', view, title, logoSize } satisfies Message)
    channel.onmessage = ({ data }: MessageEvent<Message>) => {
      if (data.type === 'hello') send()
    }
    send()
    return () => channel.close()
  }, [view, title, logoSize])
}
