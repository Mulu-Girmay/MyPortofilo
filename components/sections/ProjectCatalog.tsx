'use client'

import { useEffect, useId, useState } from 'react'
import { ProjectMedia } from '@/components/ProjectRow'
import { projects, type Project } from '@/data/projects'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'full-stack', label: 'Full stack' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ai-integrated', label: 'AI integrated' },
]

function matches(project: Project, category: string) {
  return category === 'all' || project.categories.includes(category)
}

function CatalogRow({
  project,
  expanded,
  onToggle,
}: {
  project: Project
  expanded: boolean
  onToggle: () => void
}) {
  const panelId = useId()

  return (
    <article className={`catalog-row${expanded ? ' is-expanded' : ''}`}>
      <div className="catalog-row-main">
        <button
          type="button"
          className="catalog-trigger"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <div>
            <h2 className="serif">{project.title}</h2>
            <p className="catalog-stack">{project.stack}</p>
          </div>
          <div>
            <p>{project.description}</p>
            <div className="catalog-meta">
              <p className="catalog-tags">
                {project.categories.map((item) => {
                  const label = filters.find((filter) => filter.id === item)?.label ?? item
                  return <span key={item}>{label}</span>
                })}
              </p>
              <span className="catalog-hint" aria-hidden="true">
                {expanded ? 'Close' : 'Details'} <span>{expanded ? '−' : '+'}</span>
              </span>
            </div>
          </div>
        </button>

        <div className="catalog-actions">
          {!project.categories.includes('mobile') && (project.live
            ? <a className="catalog-demo" href={project.live} target="_blank" rel="noopener noreferrer">Live demo</a>
            : <span className="catalog-demo pending-demo" aria-disabled="true">Live demo</span>)}
          <a className="catalog-source" href={project.source} target="_blank" rel="noopener noreferrer">Source code</a>
        </div>
      </div>

      <div id={panelId} className="project-collapse" aria-hidden={!expanded}>
        <div className="project-collapse-inner">
          <div className="project-extended catalog-extended">
            <ProjectMedia project={project} />
            <div className="project-body">
              <p className="project-summary">Project overview</p>
              <p className="project-explanation">{project.explanation}</p>
              <p className="project-detail-stack">{project.stack}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function ProjectCatalog() {
  const [category, setCategory] = useState('all')
  const [openTitle, setOpenTitle] = useState<string | null>(null)

  useEffect(() => {
    const syncCategory = () => {
      const hash = window.location.hash.slice(1)
      setCategory(filters.some((filter) => filter.id === hash) ? hash : 'all')
      setOpenTitle(null)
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
          <CatalogRow
            key={project.title}
            project={project}
            expanded={openTitle === project.title}
            onToggle={() => setOpenTitle((current) => (current === project.title ? null : project.title))}
          />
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
