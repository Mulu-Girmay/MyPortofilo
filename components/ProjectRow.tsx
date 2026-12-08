'use client'

import Image from 'next/image'
import { useId } from 'react'
import type { Project } from '@/data/projects'

export function ProjectMedia({ project }: { project: Project }) {
  return (
    <div className="project-media">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          width={project.imageWidth ?? 960}
          height={project.imageHeight ?? 600}
          className="project-image"
        />
      ) : (
        <div className="project-image-placeholder">
          <span className="serif">{project.title}</span>
          <small>Project image coming soon</small>
        </div>
      )}
    </div>
  )
}

export function ProjectRow({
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
    <article className={`project-row${expanded ? ' is-expanded' : ''}`}>
      <button
        type="button"
        className="project-trigger"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <div className="project-heading">
          <div>
            <h3 className="serif">{project.title}</h3>
            <p className="project-stack">{project.stack}</p>
          </div>
          <span className="project-hint" aria-hidden="true">
            {expanded ? 'Close' : 'Explore'} <span>{expanded ? '−' : '+'}</span>
          </span>
        </div>
      </button>

      <div id={panelId} className="project-collapse" aria-hidden={!expanded}>
        <div className="project-collapse-inner">
          <div className="project-extended">
            <ProjectMedia project={project} />

            <div className="project-body">
              <p className="project-summary">{project.description}</p>
              <p className="project-explanation">{project.explanation}</p>
              <p className="project-detail-stack">{project.stack}</p>

              <div className="project-links">
                {!project.categories.includes('mobile') && (project.live ? (
                  <a
                    className="project-demo"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={expanded ? 0 : -1}
                  >
                    Live demo ↗
                  </a>
                ) : (
                  <span className="project-demo pending-demo" aria-disabled="true">
                    Live demo
                  </span>
                ))}
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={expanded ? 0 : -1}
                >
                  Source code ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
