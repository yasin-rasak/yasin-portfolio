import { useEffect, useRef, useState } from 'react'
import './Reveal.css'

function Reveal({ children }) {
  const elementRef = useRef(null)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    const section = element?.querySelector('section')

    if (!element || !section) return undefined

    let frameId

    function updateFocus() {
      const bounds = element.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const active =
        bounds.top <= viewportCenter && bounds.bottom >= viewportCenter

      setIsActive(active)

      if (active && section.id) {
        document.documentElement.dataset.activeSection = section.id
      }
    }

    function handleScroll() {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(updateFocus)
    }

    updateFocus()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <div
      ref={elementRef}
      className={`section-focus${isActive ? ' is-active' : ''}`}
    >
      {children}
    </div>
  )
}

export default Reveal