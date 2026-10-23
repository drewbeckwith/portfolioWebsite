import { projects } from '../data/projects'
import './Page.css'
import './ProjectPage.css'

export default function ProjectPage({ project }) {
  const { title, type, tagline, overview, challenge, built, results, tags, link, role, client, screenshots } = project
  const [hero, ...gallery] = screenshots
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="page case-study">
      <a href="/work/" className="case-study-back">
        ← All work
      </a>

      <header className="case-study-header">
        <p className="section-title">{type === 'software' ? 'Software & apps' : 'Website'} · Case study</p>
        <h1 className="section-heading">{title}</h1>
        <p className="section-sub">{tagline}</p>

        <dl className="case-study-meta">
          <div>
            <dt>Role</dt>
            <dd>{role}</dd>
          </div>
          <div>
            <dt>Client</dt>
            <dd>{client}</dd>
          </div>
          <div>
            <dt>Stack &amp; services</dt>
            <dd>{tags.join(' · ')}</dd>
          </div>
        </dl>

        {link && (
          <a href={link} className="hero-cta hero-cta-primary" target="_blank" rel="noopener noreferrer">
            Visit live site ↗
          </a>
        )}
      </header>

      {hero && <Screenshot shot={hero} priority />}

      <div className="page-block case-study-columns">
        <div>
          <h2 className="page-subheading">Overview</h2>
          <p className="case-study-prose">{overview}</p>
        </div>
        <div>
          <h2 className="page-subheading">The challenge</h2>
          <p className="case-study-prose">{challenge}</p>
        </div>
      </div>

      <div className="page-block">
        <h2 className="page-subheading">What I built</h2>
        <ul className="page-grid case-study-built">
          {built.map(({ title: heading, text }) => (
            <li key={heading}>
              <h3>{heading}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="page-block">
        <h2 className="page-subheading">Results</h2>
        <ul className="about-list case-study-results">
          {results.map((item) => (
            <li key={item}>
              <span className="about-list-icon" aria-hidden>✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {gallery.length > 0 && (
        <div className="page-block">
          <h2 className="page-subheading">Screenshots</h2>
          <div className="case-study-gallery">
            {gallery.map((shot) => (
              <Screenshot key={shot.src} shot={shot} />
            ))}
          </div>
        </div>
      )}

      <div className="page-cta">
        <p>Want something like this for your business?</p>
        <a href="/contact/" className="hero-cta hero-cta-primary">
          Start a project
        </a>
        {next !== project && (
          <a href={`/work/${next.id}/`} className="hero-cta hero-cta-secondary">
            Next: {next.title} →
          </a>
        )}
      </div>
    </article>
  )
}

function Screenshot({ shot, priority = false }) {
  const { src, alt, caption, device } = shot
  const [width, height] = device === 'mobile' ? [500, 1000] : [1440, 900]

  return (
    <figure className={`screenshot screenshot-${device}`}>
      <div className="screenshot-frame">
        {device === 'desktop' && (
          <div className="screenshot-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        )}
        <img src={src} alt={alt} width={width} height={height} loading={priority ? 'eager' : 'lazy'} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
