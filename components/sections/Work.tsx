import { ProjectRow } from '@/components/ProjectRow'
import { Section } from '@/components/Section'
import { projects } from '@/data/projects'
import Link from 'next/link'

export function Work() {
  return <Section id="work" title="Work">
    {projects.map((project) => <ProjectRow key={project.title} project={project} />)}
    <Link className="all-works-link" href="/projects">Show all works <span aria-hidden="true">↗</span></Link>
  </Section>
}
