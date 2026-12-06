import { useEffect, useRef } from 'react'
import './rickRollVideo.css'

const VIDEO_ID = 'dQw4w9WgXcQ'

type Props = {
  active: boolean
  paused: boolean
}

function sendPlayerCommand(iframe: HTMLIFrameElement, func: 'pauseVideo' | 'playVideo') {
  iframe.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args: '' }), '*')
}

export function RickRollVideo({ active, paused }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const origin = typeof window !== 'undefined' ? window.location.origin : ''

  useEffect(() => {
    if (!active || !iframeRef.current) return
    sendPlayerCommand(iframeRef.current, paused ? 'pauseVideo' : 'playVideo')
  }, [active, paused])

  if (!active) return null

  const src = `https://www.youtube.com/embed/${VIDEO_ID}?enablejsapi=1&origin=${encodeURIComponent(origin)}&autoplay=1&rel=0&modestbranding=1`

  return (
    <section className="rickroll" aria-label="Rickroll video">
      <p className="rickroll__title">RICKROLLED!!!</p>
      <div className="rickroll__frame">
        <iframe
          ref={iframeRef}
          className="rickroll__iframe"
          src={src}
          title="Rick Astley — Never Gonna Give You Up"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  )
}