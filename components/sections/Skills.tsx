import { Section } from '@/components/Section'
import { skillGroups } from '@/data/skills'

export function Skills() {
  return <Section id="skills" title="Skills"><div className="skill-grid">
    {skillGroups.map((group) => <div className="content-row" key={group.title}><h3 className="serif">{group.title}</h3><ul className="skill-list">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>)}
  </div></Section>
}
