import { Section } from '@/components/Section'

const strengths = [
  ['Full-stack development', 'End-to-end apps with React, Node.js, Express and MongoDB, from the database to deployment.'],
  ['Real-time systems', 'Live messaging and emergency alerts with Socket.IO, JWT authentication and REST APIs.'],
  ['Mobile and tooling', 'Cross-platform Flutter apps, plus Git, Agile practice and data structures and algorithms.'],
]

export function About() {
  return (
    <Section id="about" title="About Me">
      <p className="statement serif">Fourth-year AI Stream software engineering student at Addis Ababa University and former paid intern, building products from the database to deployment.</p>
      <p className="body-copy pb-6">I build full-stack web apps with React, Node.js, Express and MongoDB, and cross-platform mobile apps with Flutter. I enjoy real-time systems, REST APIs and secure JWT authentication, and I like turning a project idea into a deployed product with clean architecture.</p>
      {strengths.map(([title, description]) => <div className="content-row" key={title}><h3 className="serif">{title}</h3><p>{description}</p></div>)}
    </Section>
  )
}
