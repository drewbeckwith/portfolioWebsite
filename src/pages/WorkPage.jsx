import { projects } from '../data/projects'
import { ProjectCard } from '../components/Projects'
import '../components/Projects.css'
import './Page.css'

const GROUPS = [
  { type: 'software', title: 'Software & apps' },
  { type: 'website', title: 'Websites' },
]

export default function WorkPage() {
  return (
    <section className="projects page">
      <p className="section-title">Work</p>
      <h1 className="section-heading">Projects</h1>
      <p className="section-sub">
        Custom software and websites I’ve built. Open any project for the full case study — the problem, what I built, the results, and screenshots.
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
        <p>Have something you want built?</p>
        <a href="/contact/" className="hero-cta hero-cta-primary">
          Start a project
        </a>
      </div>
    </section>
  )
}
