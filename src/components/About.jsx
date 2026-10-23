import './About.css'

export const SERVICES = [
  {
    title: 'Custom web apps',
    text: 'dashboards, internal tools, and SaaS-style apps with clean UIs and solid backends.',
  },
  {
    title: 'Marketing & business sites',
    text: 'fast, responsive, SEO‑friendly sites that look professional and convert.',
  },
  {
    title: 'SEO & performance',
    text: 'semantic HTML, structured content, and technical optimizations to help sites load fast and rank better.',
  },
  {
    title: 'E‑commerce & integrations',
    text: 'stores, payment flows, and connections to your existing systems.',
  },
]

export function ServiceList() {
  return (
    <ul className="about-list">
      {SERVICES.map(({ title, text }) => (
        <li key={title}>
          <span className="about-list-icon" aria-hidden>→</span>
          <span>
            <strong>{title}</strong> — {text}
          </span>
        </li>
      ))}
    </ul>
  )
}

// Home page preview — more detail lives on /about/
export default function About() {
  return (
    <section id="about" className="about about-preview">
      <p className="section-title">About</p>
      <h2 className="section-heading">What I do</h2>
      <div className="about-intro">
        <img
          src="/images/drew-beckwith.jpg"
          alt="Drew Beckwith"
          className="about-photo about-photo-sm"
          width="640"
          height="640"
          loading="lazy"
        />
        <p className="section-sub about-lead">
          I’m a Team Lead and Software Engineer who builds custom software and websites for businesses that need solutions tailored to their workflow — not generic templates — with a focus on clean code, performance, and SEO.
        </p>
      </div>
      <ServiceList />
      <a href="/about/" className="section-more">
        More about how I work →
      </a>
    </section>
  )
}
