import { projects } from '../data/projects'
import Text from './Text'
import './Projects.css'

// Home page preview — the full list with details lives on /work/
export default function Projects() {
  return (
    <section id="projects" className="projects">
      <p className="section-title">Selected work</p>
      <h2 className="section-heading">Case studies</h2>
      <p className="section-sub">
        What the client needed, what I built, and what changed.
      </p>

      <ul className="projects-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>

      <a href="/work/" className="section-more">
        All case studies →
      </a>
    </section>
  )
}

export function ProjectCard({ project, headingLevel = 'h3' }) {
  const { id, title, result, summary, tags, link, screenshots = [] } = project
  const Heading = headingLevel
  const cover = screenshots[0]
  const caseStudy = `/work/${id}/`

  return (
    <li className="project-card">
      <div className="project-card-inner">
        {cover && (
          <a href={caseStudy} className="project-card-image" tabIndex={-1} aria-hidden="true">
            <img src={cover.src} alt="" loading="lazy" width="1440" height="900" />
          </a>
        )}
        <div className="project-card-body">
          <Heading className="project-card-title">
            <a href={caseStudy}>{title}</a>
          </Heading>
          <p className="project-card-result"><Text>{result}</Text></p>
          <p className="project-card-desc">{summary}</p>
          <ul className="project-card-tags">
            {tags.map((tag) => (
              <li key={tag}>
                <span className="project-card-tag">{tag}</span>
              </li>
            ))}
          </ul>
          <div className="project-card-links">
            <a href={caseStudy} className="project-card-link">
              Read case study<span className="sr-only">: {title}</span> →
            </a>
            {link && (
              <a href={link} className="project-card-link project-card-link-muted" target="_blank" rel="noopener noreferrer">
                Live site ↗<span className="sr-only"> for {title} (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}
