import { projects } from '../data/projects'
import './Projects.css'

// Home page preview — the full list with details lives on /work/
export default function Projects() {
  return (
    <section id="projects" className="projects">
      <p className="section-title">Selected work</p>
      <h2 className="section-heading">Projects</h2>
      <p className="section-sub">
        Custom software and websites I’ve built — from client sites to my own apps.
      </p>

      <ul className="projects-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>

      <a href="/work/" className="section-more">
        See all work →
      </a>
    </section>
  )
}

export function ProjectCard({ project, headingLevel = 'h4' }) {
  const { id, title, description, tags, link, screenshots = [] } = project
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
          <p className="project-card-desc">{description}</p>
          <ul className="project-card-tags">
            {tags.map((tag) => (
              <li key={tag}>
                <span className="project-card-tag">{tag}</span>
              </li>
            ))}
          </ul>
          <div className="project-card-links">
            <a href={caseStudy} className="project-card-link">
              Read case study →
            </a>
            {link && (
              <a href={link} className="project-card-link project-card-link-muted" target="_blank" rel="noopener noreferrer">
                Live site ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}
