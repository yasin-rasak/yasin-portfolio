import { useEffect, useRef } from 'react'
import './SpaceCanvas.css'

function SpaceCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')

    if (!context) return undefined

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let width = 0
    let height = 0
    let frameId
    let lastTime = performance.now()
    let lastScrollY = window.scrollY
    let scrollEnergy = 0
    let nextMeteorAt = performance.now() + 700
    let nextConstellationAt = performance.now() + 400
    let projectIntensity = 0

    const stars = []
    const meteors = []
    const constellations = []

    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
    }

    const constellationShapes = [
      [
        [-0.55, 0.12],
        [-0.18, -0.38],
        [0.12, 0.18],
        [0.56, -0.22],
        [0.34, 0.5],
      ],
      [
        [-0.5, -0.28],
        [-0.14, 0.08],
        [0.15, -0.42],
        [0.52, 0.12],
        [0.12, 0.48],
      ],
      [
        [-0.52, 0.2],
        [-0.24, -0.42],
        [0.08, -0.05],
        [0.48, -0.32],
        [0.56, 0.35],
        [0.08, 0.5],
      ],
    ]

    const random = (minimum, maximum) =>
      Math.random() * (maximum - minimum) + minimum

    const clamp = (value, minimum, maximum) =>
      Math.min(Math.max(value, minimum), maximum)

    const pick = (items) => items[Math.floor(Math.random() * items.length)]

    function createStar() {
      const depth = random(0.35, 1)

      return {
        x: random(0, width),
        y: random(0, height),
        radius: random(0.35, 1.6) * depth,
        depth,
        opacity: random(0.12, 0.75),
        phase: random(0, Math.PI * 2),
        signal: Math.random() > 0.94,
      }
    }

    function resizeCanvas() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      width = window.innerWidth
      height = window.innerHeight

      canvas.width = Math.floor(width * pixelRatio)
      canvas.height = Math.floor(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      stars.length = 0

      const starCount = Math.round((width * height) / 10500)

      for (let index = 0; index < starCount; index += 1) {
        stars.push(createStar())
      }
    }

    function getProjectIntensity() {
      const projects = document.getElementById('projects')

      if (!projects) return 0

      const bounds = projects.getBoundingClientRect()
      const projectCenter = bounds.top + bounds.height / 2
      const viewportCenter = height / 2
      const distance = Math.abs(projectCenter - viewportCenter)

      return clamp(1 - distance / (height * 0.9), 0, 1)
    }

    function updateAmbientState() {
      pointer.x += (pointer.targetX - pointer.x) * 0.045
      pointer.y += (pointer.targetY - pointer.y) * 0.045

      const targetProjectIntensity = getProjectIntensity()
      projectIntensity += (targetProjectIntensity - projectIntensity) * 0.04
    }

    function drawNebula(time) {
      const firstX =
        width * 0.08 +
        Math.sin(time * 0.00012) * 42 +
        pointer.x * 24

      const firstY =
        height * 0.08 +
        Math.cos(time * 0.0001) * 30 +
        pointer.y * 18

      const firstGlow = context.createRadialGradient(
        firstX,
        firstY,
        0,
        firstX,
        firstY,
        width * 0.45,
      )

      firstGlow.addColorStop(0, 'rgba(199, 255, 61, 0.08)')
      firstGlow.addColorStop(0.36, 'rgba(109, 151, 50, 0.035)')
      firstGlow.addColorStop(1, 'rgba(11, 13, 10, 0)')

      context.fillStyle = firstGlow
      context.fillRect(0, 0, width, height)

      const secondX =
        width * 0.96 +
        Math.cos(time * 0.0001) * 36 +
        pointer.x * 34

      const secondY =
        height * 0.82 +
        Math.sin(time * 0.00013) * 38 +
        pointer.y * 28

      const secondGlow = context.createRadialGradient(
        secondX,
        secondY,
        0,
        secondX,
        secondY,
        width * 0.38,
      )

      secondGlow.addColorStop(0, 'rgba(199, 255, 61, 0.06)')
      secondGlow.addColorStop(0.42, 'rgba(94, 133, 39, 0.025)')
      secondGlow.addColorStop(1, 'rgba(11, 13, 10, 0)')

      context.fillStyle = secondGlow
      context.fillRect(0, 0, width, height)
    }

    function drawStars(time, deltaTime) {
      stars.forEach((star) => {
        star.y -= scrollEnergy * star.depth * 24 * deltaTime

        if (star.y < -8) star.y = height + 8
        if (star.y > height + 8) star.y = -8

        const drift = Math.sin(time * 0.0006 + star.phase) * star.depth * 7
        const x = star.x + drift + pointer.x * star.depth * 16
        const y = star.y + pointer.y * star.depth * 12
        const twinkle = star.signal
          ? 0.65 + Math.sin(time * 0.002 + star.phase) * 0.35
          : 1

        context.beginPath()
        context.arc(x, y, star.radius, 0, Math.PI * 2)

        context.fillStyle = star.signal
          ? `rgba(199, 255, 61, ${star.opacity * twinkle})`
          : `rgba(245, 247, 241, ${star.opacity})`

        context.fill()

        if (star.signal) {
          context.strokeStyle = `rgba(199, 255, 61, ${
            star.opacity * twinkle * 0.4
          })`
          context.lineWidth = 1
          context.beginPath()
          context.moveTo(x - 4, y)
          context.lineTo(x + 4, y)
          context.moveTo(x, y - 4)
          context.lineTo(x, y + 4)
          context.stroke()
        }
      })
    }

    function createConstellation() {
      const shape = pick(constellationShapes)
      const centerX = random(width * 0.16, width * 0.84)
      const centerY = random(height * 0.18, height * 0.78)
      const scale = random(
        Math.min(width, height) * 0.09,
        Math.min(width, height) * 0.16,
      )
      const rotation = random(0, Math.PI * 2)

      const points = shape.map(([x, y]) => ({
        x:
          centerX +
          (x * Math.cos(rotation) - y * Math.sin(rotation)) * scale,
        y:
          centerY +
          (x * Math.sin(rotation) + y * Math.cos(rotation)) * scale,
      }))

      constellations.push({
        points,
        age: 0,
        lifetime: random(8, 13),
      })
    }

    function drawConstellations(deltaTime) {
      for (let index = constellations.length - 1; index >= 0; index -= 1) {
        const constellation = constellations[index]
        constellation.age += deltaTime

        if (constellation.age >= constellation.lifetime) {
          constellations.splice(index, 1)
          continue
        }

        const fadeIn = clamp(constellation.age / 1.1, 0, 1)
        const fadeOut = clamp(
          (constellation.lifetime - constellation.age) / 1.6,
          0,
          1,
        )
        const opacity = fadeIn * fadeOut

        if (opacity <= 0.01) continue

        context.beginPath()

        constellation.points.forEach((point, pointIndex) => {
          if (pointIndex === 0) {
            context.moveTo(point.x, point.y)
          } else {
            context.lineTo(point.x, point.y)
          }
        })

        context.strokeStyle = `rgba(199, 255, 61, ${opacity * 0.18})`
        context.lineWidth = 0.7
        context.stroke()

        constellation.points.forEach((point, pointIndex) => {
          const pulse =
            0.7 +
            Math.sin(performance.now() * 0.002 + pointIndex * 1.7) * 0.3

          context.beginPath()
          context.arc(point.x, point.y, 2.8 * pulse, 0, Math.PI * 2)
          context.fillStyle = `rgba(199, 255, 61, ${opacity * pulse})`
          context.fill()
        })
      }
    }

    function createMeteor() {
      meteors.push({
        x: random(width * 0.45, width * 1.15),
        y: random(-height * 0.2, height * 0.42),
        angle: random(2.15, 2.52),
        length: random(85, 190),
        speed: random(850, 1450),
        width: random(1, 1.6),
        distance: 0,
      })
    }

    function drawMeteors(deltaTime) {
      for (let index = meteors.length - 1; index >= 0; index -= 1) {
        const meteor = meteors[index]
        meteor.distance += meteor.speed * deltaTime

        const x = meteor.x + Math.cos(meteor.angle) * meteor.distance
        const y = meteor.y + Math.sin(meteor.angle) * meteor.distance
        const tailX = x - Math.cos(meteor.angle) * meteor.length
        const tailY = y - Math.sin(meteor.angle) * meteor.length

        const trail = context.createLinearGradient(tailX, tailY, x, y)
        trail.addColorStop(0, 'rgba(199, 255, 61, 0)')
        trail.addColorStop(0.7, 'rgba(199, 255, 61, 0.18)')
        trail.addColorStop(1, 'rgba(245, 247, 241, 0.95)')

        context.beginPath()
        context.moveTo(tailX, tailY)
        context.lineTo(x, y)
        context.strokeStyle = trail
        context.lineWidth = meteor.width
        context.stroke()

        if (x < -220 || y > height + 220) {
          meteors.splice(index, 1)
        }
      }
    }

    function drawFrame(time, deltaTime) {
      context.clearRect(0, 0, width, height)
      drawNebula(time)
      drawStars(time, deltaTime)
      drawConstellations(deltaTime)
      drawMeteors(deltaTime)
    }

    function animate(time) {
      const deltaTime = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time

      scrollEnergy *= 0.93
      updateAmbientState()

      if (time >= nextMeteorAt) {
        createMeteor()
        nextMeteorAt = time + random(2800, 6000)
      }

    if (constellations.length < 2 && time >= nextConstellationAt) {
      createConstellation()
      nextConstellationAt = time + random(3000, 5500)
    }

      drawFrame(time, deltaTime)
      frameId = requestAnimationFrame(animate)
    }

    function handleScroll() {
      const difference = window.scrollY - lastScrollY
      lastScrollY = window.scrollY

      scrollEnergy = clamp(scrollEnergy + difference * 0.016, -3.5, 3.5)
    }

    function handlePointerMove(event) {
      pointer.targetX = (event.clientX / width - 0.5) * 2
      pointer.targetY = (event.clientY / height - 0.5) * 2
    }

    function resetPointer() {
      pointer.targetX = 0
      pointer.targetY = 0
    }

    resizeCanvas()
    drawFrame(performance.now(), 0)

    if (reduceMotion) return undefined

    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerleave', resetPointer)

    frameId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', resetPointer)
    }
  }, [])

  return <canvas ref={canvasRef} className="space-canvas" aria-hidden="true" />
}

export default SpaceCanvas