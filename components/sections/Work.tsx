import { ProjectRow } from '@/components/ProjectRow'
import { Section } from '@/components/Section'
import { projects } from '@/data/projects'
import Link from 'next/link'
import { MobileSectionTransition } from '@/components/MobileSectionTransition'

export function Work() {
  return <Section id="work" title="Work">
    {projects.map((project, index) => <MobileSectionTransition key={project.title} className="work-stack-item" delay={Math.min(index, 4) * 40}><ProjectRow project={project} /></MobileSectionTransition>)}
    <Link className="all-works-link" href="/projects">Show all works <span aria-hidden="true">↗</span></Link>
  </Section>
}
