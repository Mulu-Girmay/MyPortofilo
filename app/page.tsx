import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Skills } from '@/components/sections/Skills'
import { Work } from '@/components/sections/Work'
import { Hero } from '@/components/hero/Hero'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <main className="wrap">
        <About />
        <Experience />
        <Work />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
