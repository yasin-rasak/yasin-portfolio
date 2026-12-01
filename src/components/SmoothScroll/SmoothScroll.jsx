import { useEffect } from 'react'
import Lenis from 'lenis'

function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reducedMotion) return undefined

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.05,
      easing: (progress) => 1 - Math.pow(1 - progress, 4),
      smoothWheel: true,
      wheelMultiplier: 0.82,
      touchMultiplier: 1,
      anchors: true,
    })

    return () => lenis.destroy()
  }, [])

  return null
}

export default SmoothScroll