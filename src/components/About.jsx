import './About.css'

export const SERVICES = [
  {
    title: 'Business websites',
    text: 'fast, responsive sites that look professional and turn visitors into inquiries.',
  },
  {
    title: 'SEO',
    text: 'page titles, structured content and technical fixes that help local customers find you.',
  },
  {
    title: 'Integrations & custom tools',
    text: 'connecting the systems you already use, or building the tool you’re missing.',
  },
]

export function ServiceList() {
  return (
    <ul className="about-list">
      {SERVICES.map(({ title, text }) => (
        <li key={title}>
          <span className="about-list-icon" aria-hidden="true">→</span>
          <span>
            <strong>{title}</strong> — {text}
          </span>
        </li>
      ))}
    </ul>
  )
}

// Home page "Freelance work" section — more detail lives on /about/
export default function About() {
  return (
    <section id="freelance" className="about about-preview">
      <p className="section-title">Freelance work</p>
      <h2 className="section-heading">Websites and SEO for local businesses</h2>
      <p className="section-sub about-lead">
        I take on a small number of freelance projects. You work directly with me, from the first meeting to launch.
      </p>
      <ServiceList />
      <a href="/about/" className="section-more">
        More about me and how I work →
      </a>
    </section>
  )
}
