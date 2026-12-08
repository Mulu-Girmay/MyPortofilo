'use client'

import { useState } from 'react'
import { ProjectRow } from '@/components/ProjectRow'
import { Section } from '@/components/Section'
import { projects } from '@/data/projects'
import Link from 'next/link'
import { MobileSectionTransition } from '@/components/MobileSectionTransition'

export function Work() {
  const [openTitle, setOpenTitle] = useState<string | null>(null)
  const featuredProjects = projects.filter((project) => !project.catalogOnly)

  return (
    <Section id="work" title="Work">
      {featuredProjects.map((project, index) => (
        <MobileSectionTransition key={project.title} className="work-stack-item" delay={Math.min(index, 4) * 40}>
          <ProjectRow
            project={project}
            expanded={openTitle === project.title}
            onToggle={() => setOpenTitle((current) => (current === project.title ? null : project.title))}
          />
        </MobileSectionTransition>
      ))}
      <Link className="all-works-link" href="/projects">Show all works <span aria-hidden="true">↗</span></Link>
    </Section>
  )
}
