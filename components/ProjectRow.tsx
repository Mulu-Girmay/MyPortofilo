import { projects } from '@/data/projects'

export function ProjectRow({ project }: { project: (typeof projects)[number] }) {
  return <article className="project-row" tabIndex={0}>
    <div className="project-heading">
      <div><h3 className="serif">{project.title}</h3><p className="project-stack">{project.stack}</p></div>
      <span className="project-hint" aria-hidden="true">Explore <span>↗</span></span>
    </div>
    <div className="project-detail">
      <div><p>{project.description}</p><p className="project-detail-stack">{project.stack}</p></div>
      <div className="project-links">
        {!project.categories.includes('mobile') && (project.live
          ? <a className="project-demo" href={project.live} target="_blank" rel="noopener noreferrer">Live demo ↗</a>
          : <span className="project-demo pending-demo" aria-disabled="true">Live demo</span>)}
        <a href={project.source} target="_blank" rel="noopener noreferrer">Source code ↗</a>
      </div>
    </div>
  </article>
}
