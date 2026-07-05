import { useEffect, useRef } from 'react'

const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4'

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const prevXRef = useRef<number | null>(null)
  const targetTimeRef = useRef(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleMouseMove = (event: MouseEvent) => {
      if (window.innerWidth < 1024) return
      if (!video.duration || Number.isNaN(video.duration)) return

      const currentX = event.clientX
      const previousX = prevXRef.current
      prevXRef.current = currentX

      if (previousX === null) return

      const delta = currentX - previousX
      const deltaTime = (delta / window.innerWidth) * 0.8 * video.duration

      const base = targetTimeRef.current || video.currentTime
      const targetTime = Math.min(Math.max(base + deltaTime, 0), video.duration)

      targetTimeRef.current = targetTime
      video.currentTime = targetTime
    }

    const handleSeeked = () => {
      targetTimeRef.current = video.currentTime
    }

    window.addEventListener('mousemove', handleMouseMove)
    video.addEventListener('seeked', handleSeeked)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      video.removeEventListener('seeked', handleSeeked)
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (window.innerWidth < 1024) {
      video.autoplay = true
      video.play().catch(() => {})
    }
  }, [])

  return (
    <div className="order-last lg:order-none relative lg:absolute lg:inset-0 lg:z-0 overflow-hidden pointer-events-none w-full aspect-square md:aspect-video lg:aspect-auto lg:h-full bg-neutral-50 lg:bg-transparent">
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        src={VIDEO_SRC}
        className="w-full h-full object-cover object-right lg:object-right-bottom"
      />
    </div>
  )
}
