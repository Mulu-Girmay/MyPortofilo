'use client'

import { useEffect, useRef } from 'react'

export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const hero = canvas?.parentElement
    const context = canvas?.getContext('2d')
    if (!canvas || !hero || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let mouseX = -999
    let mouseY = -999
    let time = 0
    let frame = 0
    let visible = true

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      context.clearRect(0, 0, width, height)
      context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--fg').trim()
      for (let y = 12; y < height; y += 24) {
        for (let x = 12; x < width; x += 24) {
          const distance = Math.hypot(x - mouseX, y - mouseY)
          const influence = Math.max(0, 1 - distance / 180)
          const wave = reducedMotion ? 0 : (Math.sin((x + y) * 0.012 + time) + 1) / 2
          const radius = 0.8 + wave * 0.9 + influence * influence * 8
          context.globalAlpha = Math.min(1, 0.22 + wave * 0.12 + influence * 0.8)
          context.beginPath()
          context.arc(x, y, radius, 0, Math.PI * 2)
          context.fill()
        }
      }
      context.globalAlpha = 1
    }
    const resize = () => {
      const bounds = hero.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = bounds.width
      height = bounds.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }
    const animate = () => {
      if (visible && !reducedMotion) {
        time += 0.02
        draw()
      }
      frame = window.requestAnimationFrame(animate)
    }
    const move = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect()
      mouseX = event.clientX - bounds.left
      mouseY = event.clientY - bounds.top
      if (reducedMotion) draw()
    }
    const leave = () => { mouseX = mouseY = -999; if (reducedMotion) draw() }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    observer.observe(hero)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', leave)
    window.addEventListener('resize', resize)
    resize()
    animate()
    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
}
