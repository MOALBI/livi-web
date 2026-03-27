import { useEffect, useRef } from 'react'
import { publicUrl } from '../logic/publicUrl'

/**
 * Local video: `public/images/ocean.mp4`. Fallback: Mixkit — free for commercial use.
 * @see https://mixkit.co/license/
 */
const FALLBACK_OCEAN_MP4 =
  'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-the-ocean-waves-4176-large.mp4'

export function SeaVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const tryPlay = () => {
      void el.play().catch(() => {
        /* autoplay policies — muted should work; ignore if blocked */
      })
    }
    tryPlay()
    el.addEventListener('loadeddata', tryPlay)
    el.addEventListener('canplay', tryPlay)
    return () => {
      el.removeEventListener('loadeddata', tryPlay)
      el.removeEventListener('canplay', tryPlay)
    }
  }, [])

  return (
    <div id="video-container" aria-hidden="true">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={publicUrl('images/ocean.mp4')} type="video/mp4" />
        <source src={FALLBACK_OCEAN_MP4} type="video/mp4" />
      </video>
      <div id="video-overlay" />
    </div>
  )
}
