import { projects } from '../data/projects'
import { ProjectCard } from '../components/Projects'
import '../components/Projects.css'
import './Page.css'

const GROUPS = [
  { type: 'software', title: 'Software & integrations' },
  { type: 'website', title: 'Websites & SEO' },
]

export default function WorkPage() {
  return (
    <section className="projects page">
      <p className="section-title">Work</p>
      <h1 className="section-heading">Case studies</h1>
      <p className="section-sub">
        Each one covers the client and the problem, what I learned in discovery, what I built, and the results.
      </p>

      {GROUPS.map(({ type, title }) => {
        const items = projects.filter((p) => p.type === type)
        if (items.length === 0) return null
        return (
          <div key={type} className="projects-group">
            <h2 className="projects-group-title">
              <span className="projects-group-icon" aria-hidden>▹</span>
              {title}
            </h2>
            <ul className="projects-list">
              {items.map((project) => (
                <ProjectCard key={project.id} project={project} headingLevel="h3" />
              ))}
            </ul>
          </div>
        )
      })}

      <div className="page-cta">
        <p>Hiring, or have something you want built?</p>
        <a href="/contact/" className="hero-cta hero-cta-primary">
          Get in touch
        </a>
      </div>
    </section>
  )
}
