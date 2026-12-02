import { profile, isTodo } from '../data/profile'
import Text from './Text'
import './Contact.css'

const LINKS = [
  { label: 'Email', href: `mailto:${profile.email}`, value: profile.email },
  { label: 'Phone', href: `tel:${profile.phone}`, value: profile.phoneLabel },
  { label: 'LinkedIn', href: profile.linkedin, value: 'linkedin.com/in/drew-beckwith-522292200', external: true },
  { label: 'GitHub', href: profile.github, value: 'github.com/drewbeckwith', external: true },
]

export function ContactLinks() {
  return (
    <ul className="contact-links">
      {LINKS.map(({ label, href, value, external }) => (
        <li key={label}>
          {isTodo(href) ? (
            <span className="contact-link">
              <span className="contact-link-label">{label}</span>
              <Text>{value}</Text>
            </span>
          ) : (
            <a
              href={href}
              className="contact-link"
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <span className="contact-link-label">{label}</span>
              <span className="contact-link-value">{value}</span>
              {external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

// Home page preview — more detail lives on /contact/
export default function Contact() {
  return (
    <section id="contact" className="contact contact-preview">
      <p className="section-title">Contact</p>
      <h2 className="section-heading">Get in touch</h2>
      <p className="section-sub contact-lead">
        Hiring, or have a project in mind? Send me a note and I’ll get back to you.
      </p>
      <ContactLinks />
      <a href="/contact/" className="section-more">
        What to include in your message →
      </a>
    </section>
  )
}
