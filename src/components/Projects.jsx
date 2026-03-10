import { projects } from '../data/projects'
import './Projects.css'

export default function Projects() {
  const software = projects.filter((p) => p.type === 'software')
  const websites = projects.filter((p) => p.type === 'website')

  return (
    <section id="projects" className="projects">
      <p className="section-title">Selected work</p>
      <h2 className="section-heading">Projects</h2>
      <p className="section-sub">
        Custom software and websites I’ve built for clients — from internal tools to public-facing sites.
      </p>

      {software.length > 0 && (
        <div className="projects-group">
          <h3 className="projects-group-title">
            <span className="projects-group-icon" aria-hidden>▹</span>
            Software &amp; apps
          </h3>
          <ul className="projects-list">
            {software.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </ul>
        </div>
      )}

      {websites.length > 0 && (
        <div className="projects-group">
          <h3 className="projects-group-title">
            <span className="projects-group-icon" aria-hidden>▹</span>
            Websites
          </h3>
          <ul className="projects-list">
            {websites.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </ul>
        </div>
      )}

      <p className="projects-more">
        More case studies and screenshots coming soon. <a href="#contact">Get in touch</a> to discuss your project.
      </p>
    </section>
  )
}

function ProjectCard({ project }) {
  const { title, description, tags, link, image } = project

  return (
    <li className="project-card">
      <div className="project-card-inner">
        {image && (
          <div className="project-card-image">
            <img src={image} alt="" />
          </div>
        )}
        <div className="project-card-body">
          <h4 className="project-card-title">{title}</h4>
          <p className="project-card-desc">{description}</p>
          <ul className="project-card-tags">
            {tags.map((tag) => (
              <li key={tag}>
                <span className="project-card-tag">{tag}</span>
              </li>
            ))}
          </ul>
          {link && link !== '#' && (
            <a href={link} className="project-card-link" target="_blank" rel="noopener noreferrer">
              View project →
            </a>
          )}
        </div>
      </div>
    </li>
  )
}
