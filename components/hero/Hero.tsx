import { DotGrid } from '@/components/hero/DotGrid'
import { Portrait } from '@/components/hero/Portrait'
import { Header } from '@/components/layout/Header'
import { profile } from '@/data/profile'

export function Hero() {
  return (
    <section id="top" className="hero " >
      <DotGrid />
      <div className="wrap hero-inner">
        <Header />
        <div className="hero-bottom ">
          <div className="hero-intro">
            <h1 className="serif">Mulu<br />Girmay</h1>
            <p>{profile.role}</p>
            <small>{profile.education} {profile.availability}</small>
            <div className="hero-actions">
              <a className="hero-cv" href={profile.resume} download="Mulu-Girmay-Gebru-CV.pdf">
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <Portrait />
        </div>
      </div>
    </section>
  )
}
