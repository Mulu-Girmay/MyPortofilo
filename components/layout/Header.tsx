'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ThemeToggle } from '@/components/ThemeToggle'

const links = [
  { label: 'About', href: '#about', hide: true },
  { label: 'Work', href: '#work', hide: true },
  { label: 'Experience', href: '#experience', hide: false },
  { label: 'Skills', href: '#skills', hide: true },
  { label: 'Contact', href: '#contact', hide: false },
]

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <Link href="#top"><strong>Mulu Girmay</strong></Link>
      <nav className="site-nav" aria-label="Main navigation">
        {links.map((link) => <Link key={link.href} className={link.hide ? 'hide' : ''} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        <ThemeToggle />
        <button className={`mobile-menu${open ? ' is-open' : ''}`} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </nav>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}</nav>}
    </header>
  )
}
