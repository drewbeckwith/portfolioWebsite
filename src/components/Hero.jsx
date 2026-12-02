import { profile, isTodo } from '../data/profile'
import Text from './Text'
import './Hero.css'

const LINKS = [
  { label: 'Resume (PDF)', href: profile.resume, primary: true },
  { label: 'LinkedIn', href: profile.linkedin, external: true },
  { label: 'GitHub', href: profile.github, external: true },
  { label: 'Email', href: `mailto:${profile.email}` },
]

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <p className="hero-label">
          <span className="hero-label-prefix">$</span> whoami
        </p>
        <h1 id="hero-heading" className="hero-title">
          {profile.name}
        </h1>
        <p className="hero-tagline">
          Software engineer and team lead. I build integrations and websites that solve real problems for real
          businesses.
        </p>
        <p className="hero-desc">
          I lead a team of 8 engineers at McLeod Software in Birmingham, AL. On the side, I build my own products and
          websites for local businesses.
        </p>
        <ul className="hero-actions" aria-label="Links">
          {LINKS.map(({ label, href, primary, external }) => (
            <li key={label}>
              {isTodo(href) ? (
                <span className="hero-cta hero-cta-secondary hero-cta-todo">
                  {label} <Text>{href}</Text>
                </span>
              ) : (
                <a
                  href={href}
                  className={`hero-cta ${primary ? 'hero-cta-primary' : 'hero-cta-secondary'}`}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-grid">
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i} className="hero-grid-cell" style={{ animationDelay: `${i * 0.05}s` }} />
          ))}
        </div>
      </div>
    </section>
  )
}
