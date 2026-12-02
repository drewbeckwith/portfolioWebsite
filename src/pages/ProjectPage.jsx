import { projects } from '../data/projects'
import { isTodo } from '../data/profile'
import Text from '../components/Text'
import '../components/About.css'
import './Page.css'
import './ProjectPage.css'

export default function ProjectPage({ project }) {
  const {
    title, type, result, problem, discovery, built, tradeoffs, results, next: nextSteps,
    testimonial, video, repo, tags, link, linkLabel, role, client, launched, screenshots,
  } = project
  const shot = screenshots[0]
  const index = projects.indexOf(project)
  const nextProject = projects[(index + 1) % projects.length]

  return (
    <article className="page case-study">
      <a href="/work/" className="case-study-back">
        ← All case studies
      </a>

      <header className="case-study-header">
        <p className="section-title">{type === 'software' ? 'Software & integrations' : 'Website & SEO'} · Case study</p>
        <h1 className="section-heading">{title}</h1>
        <p className="case-study-result"><Text>{result}</Text></p>

        <dl className="case-study-meta">
          <div>
            <dt>Client</dt>
            <dd>{client}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{role}</dd>
          </div>
          <div>
            <dt>Launched</dt>
            <dd><Text>{launched}</Text></dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{tags.join(' · ')}</dd>
          </div>
        </dl>
      </header>

      <div className="case-study-body">
        <h2 className="page-subheading">The client and the problem</h2>
        <p className="case-study-prose">{problem}</p>

        <h2 className="page-subheading">Discovery</h2>
        <p className="case-study-prose">{discovery.intro}</p>
        <dl className="case-study-discovery">
          <div>
            <dt>What they asked for</dt>
            <dd><Text>{discovery.asked}</Text></dd>
          </div>
          <div>
            <dt>What they actually needed</dt>
            <dd><Text>{discovery.needed}</Text></dd>
          </div>
        </dl>

        <h2 className="page-subheading">What I built</h2>
        <ul className="about-list case-study-list">
          {built.map(({ title: heading, text }) => (
            <li key={heading}>
              <span className="about-list-icon" aria-hidden="true">→</span>
              <span>
                <strong>{heading}:</strong> <Text>{text}</Text>
              </span>
            </li>
          ))}
        </ul>
        {tradeoffs && (
          <p className="case-study-prose case-study-tradeoffs">
            <strong>Decisions and tradeoffs:</strong> <Text>{tradeoffs}</Text>
          </p>
        )}

        <h2 className="page-subheading">Results</h2>
        <ul className="case-study-stats">
          {results.map(({ value, label }) => (
            <li key={label}>
              <span className="case-study-stat-value"><Text>{value}</Text></span>
              <span className="case-study-stat-label">{label}</span>
            </li>
          ))}
        </ul>

        {testimonial && (
          <figure className="case-study-quote">
            <blockquote>
              <p><Text>{testimonial.quote}</Text></p>
            </blockquote>
            <figcaption>
              <Text>{testimonial.name}</Text>, {testimonial.role}
            </figcaption>
          </figure>
        )}

        <h2 className="page-subheading">What I’d do next</h2>
        <ul className="about-list case-study-list">
          {nextSteps.map((item) => (
            <li key={item}>
              <span className="about-list-icon" aria-hidden="true">→</span>
              <span><Text>{item}</Text></span>
            </li>
          ))}
        </ul>

        {video && (
          <>
            <h2 className="page-subheading">Demo</h2>
            {isTodo(video) ? (
              <p className="case-study-prose"><Text>{video}</Text></p>
            ) : (
              <div className="case-study-video">
                <iframe
                  src={video}
                  title={`${title} demo video`}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </>
        )}
      </div>

      {shot && (
        <Screenshot shot={shot} />
      )}

      <div className="page-cta">
        {link && (
          <a href={link} className="hero-cta hero-cta-primary" target="_blank" rel="noopener noreferrer">
            Visit {linkLabel ?? 'the live site'} ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {repo && (
          <a href={repo} className="hero-cta hero-cta-secondary" target="_blank" rel="noopener noreferrer">
            View the code ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {nextProject !== project && (
          <a href={`/work/${nextProject.id}/`} className="hero-cta hero-cta-secondary">
            Next case study: {nextProject.title} →
          </a>
        )}
      </div>
    </article>
  )
}

function Screenshot({ shot }) {
  const { src, alt, caption, device } = shot
  const [width, height] = device === 'mobile' ? [500, 1000] : [1440, 900]

  return (
    <figure className={`screenshot screenshot-${device} case-study-shot`}>
      <div className="screenshot-frame">
        {device === 'desktop' && (
          <div className="screenshot-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        )}
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
