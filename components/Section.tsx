import type { ReactNode } from 'react'

export function Section({ id, title, children, className = '' }: { id: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`portfolio-section ${className}`}>
      <div className="columns">
        <h2 className="section-title serif">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}
