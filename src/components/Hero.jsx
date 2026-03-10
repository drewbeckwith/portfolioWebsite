import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <p className="hero-label">
          <span className="hero-label-prefix">$</span> whoami
        </p>
        <h1 id="hero-heading" className="hero-title">
          Custom software
          <br />
          <span className="hero-title-accent">&amp; websites</span>
          <br />
          <span className="hero-title-sub">that ship.</span>
        </h1>
        <p className="hero-desc">
          Beckwith Drew It Up — I build tailored applications and sites for businesses, from dashboards and tools to full e‑commerce and marketing sites.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="hero-cta hero-cta-primary">
            View work
          </a>
          <a href="#contact" className="hero-cta hero-cta-secondary">
            Get in touch
          </a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-grid">
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i} className="hero-grid-cell" style={{ animationDelay: `${i * 0.05}s` }} />
          ))}
        </div>
      </div>
    </section>
  )
}
