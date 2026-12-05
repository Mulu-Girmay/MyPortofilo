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
          </div>
          <Portrait />
        </div>
      </div>
    </section>
  )
}
