'use client'

import { useEffect, useState } from 'react'
import { projects } from '@/data/projects'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'full-stack', label: 'Full stack' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ai-integrated', label: 'AI integrated' },
]

function matches(project: (typeof projects)[number], category: string) {
  return category === 'all' || project.categories.includes(category)
}

export function ProjectCatalog() {
  const [category, setCategory] = useState('all')

  useEffect(() => {
    const syncCategory = () => {
      const hash = window.location.hash.slice(1)
      setCategory(filters.some((filter) => filter.id === hash) ? hash : 'all')
    }
    syncCategory()
    window.addEventListener('hashchange', syncCategory)
    return () => window.removeEventListener('hashchange', syncCategory)
  }, [])

  const visibleProjects = projects.filter((project) => matches(project, category))

  return (
    <>
      <nav className="catalog-filters" aria-label="Filter projects">
        {filters.map((filter) => {
          const count = projects.filter((project) => matches(project, filter.id)).length
          return (
            <a key={filter.id} href={`#${filter.id}`} aria-current={filter.id === category ? 'true' : undefined}>
              {filter.label}<small>{count}</small>
            </a>
          )
        })}
        <span className="catalog-count">Showing {visibleProjects.length} of {projects.length}</span>
      </nav>
      <div className="catalog-list" aria-live="polite">
        {visibleProjects.length > 0 ? visibleProjects.map((project) => (
          <article className="catalog-row" key={project.title}>
            <div>
              <h2 className="serif">{project.title}</h2>
              <p className="catalog-stack">{project.stack}</p>
            </div>
            <div>
              <p>{project.description}</p>
              <p className="catalog-tags">{project.categories.map((item) => {
                const label = filters.find((filter) => filter.id === item)?.label ?? item
                return <span key={item}>{label}</span>
              })}</p>
            </div>
            <div className="catalog-actions">
              {!project.categories.includes('mobile') && (project.live
                ? <a className="catalog-demo" href={project.live} target="_blank" rel="noopener noreferrer">Live demo</a>
                : <span className="catalog-demo pending-demo" aria-disabled="true">Live demo</span>)}
              <a className="catalog-source" href={project.source} target="_blank" rel="noopener noreferrer">Source code</a>
            </div>
          </article>
        )) : (
          <div className="catalog-empty">
            <h2 className="serif">Nothing here yet.</h2>
            <p>AI integrated projects are on the way. In the meantime, browse everything else.</p>
            <a href="#all">Show all projects</a>
          </div>
        )}
      </div>
    </>
  )
}
