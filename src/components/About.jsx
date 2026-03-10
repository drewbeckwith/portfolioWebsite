import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <p className="section-title">About</p>
      <h2 className="section-heading">What I do</h2>
      <p className="section-sub about-lead">
        I build custom software and websites for businesses that need solutions tailored to their workflow — not generic templates — with a focus on clean code, performance, and SEO.
      </p>
      <ul className="about-list">
        <li>
          <span className="about-list-icon" aria-hidden>→</span>
          <strong>Custom web apps</strong> — dashboards, internal tools, and SaaS-style apps with clean UIs and solid backends.
        </li>
        <li>
          <span className="about-list-icon" aria-hidden>→</span>
          <strong>Marketing &amp; business sites</strong> — fast, responsive, SEO‑friendly sites that look professional and convert.
        </li>
        <li>
          <span className="about-list-icon" aria-hidden>→</span>
          <strong>SEO &amp; performance</strong> — semantic HTML, structured content, and technical optimizations to help sites load fast and rank better.
        </li>
        <li>
          <span className="about-list-icon" aria-hidden>→</span>
          <strong>E‑commerce &amp; integrations</strong> — stores, payment flows, and connections to your existing systems.
        </li>
      </ul>
      <p className="about-cta">
        If you have a project in mind, <a href="#contact">let’s talk</a>.
      </p>
    </section>
  )
}
