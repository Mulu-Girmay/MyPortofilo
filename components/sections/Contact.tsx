import { Section } from '@/components/Section'
import { profile } from '@/data/profile'

export function Contact() {
  return <Section id="contact" title="Contact" className="contact-section">
    <h3 className="contact-lead serif">Let’s turn your next idea into a shipped product.</h3>
    <p className="contact-copy">Open to remote and local internships or junior developer roles. Reach out if you’d like to collaborate or discuss an opportunity.</p>
    <div className="contact-info">
      <a href={`mailto:${profile.email}`}><b>Email</b><span>{profile.email}</span></a>
      <a href={`tel:${profile.phoneLink}`}><b>Phone</b><span>{profile.phone}</span></a>
      <div><b>Location</b><span>{profile.location}</span></div>
    </div>
    <div className="contact-actions">
      <a className="contact-button" href={`mailto:${profile.email}`}>Get in touch</a>
      <a className="contact-button contact-button-secondary" href={profile.resume} download="Mulu-Girmay-Gebru-CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
    </div>
    <div className="social-links"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
  </Section>
}