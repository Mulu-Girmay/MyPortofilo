'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

export function MobileSectionTransition({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'idle' | 'pending' | 'visible'>('idle')

  useEffect(() => {
    const element = ref.current
    const mobile = window.matchMedia('(max-width: 820px)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!element || !mobile || reducedMotion || !('IntersectionObserver' in window)) {
      setState('visible')
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setState('visible')
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    observer.observe(element)
    setState('pending')
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} className={`mobile-section-transition is-${state} ${className}`} style={{ '--reveal-delay': `${delay}ms`, '--stack-index': delay / 40 } as CSSProperties}>{children}</div>
}
