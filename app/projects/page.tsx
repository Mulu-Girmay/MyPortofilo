import type { Metadata } from 'next'
import Link from 'next/link'
import { ProjectCatalog } from '@/components/sections/ProjectCatalog'
import { ThemeToggle } from '@/components/ThemeToggle'

export const metadata: Metadata = {
  title: 'Projects | Mulu Girmay',
  description: 'Selected web and mobile projects by Mulu Girmay.',
}

export default function ProjectsPage() {
  return (
    <div className="wrap all-projects-page">
      <header className="all-projects-header">
        <Link href="/"><strong >Mulu Girmay</strong></Link>
        <nav><Link href="/">Back to portfolio</Link><ThemeToggle /></nav>
      </header>
      <main>
        <div className="catalog-intro">
          <h1 className="serif">My Works</h1>
          <p>Everything I’ve built, from frontend sites to full-stack apps and mobile apps. Filter by type.</p>
        </div>
        <ProjectCatalog />
      </main>
      <footer className="catalog-footer">
        <span>© {new Date().getFullYear()} Mulu Girmay Gebru</span>
        <a href="https://github.com/Mulu-Girmay?tab=repositories" target="_blank" rel="noopener noreferrer">All repositories on GitHub</a>
      </footer>
    </div>
  )
}
