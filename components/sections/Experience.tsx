import { Section } from '@/components/Section'
import { experience } from '@/data/experience'

export function Experience() {
  return <Section id="experience" title="Experience">
    {experience.map((item) => <div className="content-row" key={item.title}>
      <div><h3 className="serif">{item.title}</h3><p className="muted">{item.organization}<br />{item.detail}</p></div>
      <ul className="experience-list">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}<li><a className="experience-link" href={item.link} target="_blank" rel="noopener noreferrer">Kebu on GitHub ↗</a></li></ul>
    </div>)}
  </Section>
}
