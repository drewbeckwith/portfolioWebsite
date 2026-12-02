import { ServiceList } from '../components/About'
import '../components/About.css'
import './Page.css'

const INTERESTS = [
  'Building scalable systems',
  'Improving developer workflows and efficiency',
  'Creating clean, maintainable architecture',
  'Bridging the gap between technical execution and business needs',
]

const PROCESS = [
  {
    title: 'Discover',
    text: 'I meet with you to learn about your business, who you’re building for, and what success looks like.',
  },
  {
    title: 'Plan & design',
    text: 'I map out the pages or features and design a look that fits your brand — no off-the-shelf templates.',
  },
  {
    title: 'Build',
    text: 'I write clean, maintainable code and share progress along the way so there are no surprises.',
  },
  {
    title: 'Launch',
    text: 'I handle deployment, performance checks, and SEO basics so it’s ready for real users on day one.',
  },
  {
    title: 'Support',
    text: 'After launch I’m around for updates, fixes, and new features as your needs grow.',
  },
]

const VALUES = [
  {
    title: 'Tailored, not templated',
    text: 'Everything is built around how your business actually works.',
  },
  {
    title: 'Clean code',
    text: 'Readable, maintainable code that’s easy to extend later.',
  },
  {
    title: 'Fast & findable',
    text: 'Performance and SEO are part of the build, not an afterthought.',
  },
  {
    title: 'Work directly with me',
    text: 'You talk to the person building your project — no hand-offs.',
  },
]

export default function AboutPage() {
  return (
    <section className="about page">
      <p className="section-title">About</p>
      <div className="about-intro">
        <img
          src="/images/drew-beckwith.jpg"
          alt="Drew Beckwith"
          className="about-photo"
          width="640"
          height="640"
        />
        <div>
          <h1 className="section-heading">Custom software &amp; websites, built to fit</h1>
          <p className="section-sub about-lead">
            I’m Drew Beckwith, a Team Lead and Software Engineer based in Birmingham, AL, and the developer behind Beckwith Drew It Up. I build custom software and websites for businesses that need solutions tailored to their workflow — not generic templates — with a focus on clean code, performance, and SEO.
          </p>
        </div>
      </div>

      <div className="page-block">
        <h2 className="page-subheading">Background</h2>
        <div className="about-prose">
          <p>
            By day, I’m a Team Lead and Software Engineer at McLeod Software, focused on building scalable, high-performing full stack applications. I lead a team of developers while continuing to contribute hands-on across the stack.
          </p>
          <p>
            In that role, I mentor engineers, unblock development challenges, and help drive technical direction while keeping a strong focus on code quality and long-term system design. I enjoy solving complex problems — whether that’s optimizing backend performance, improving system reliability, or building intuitive user-facing features.
          </p>
          <p>
            My background spans backend development in Java, frontend development in TypeScript, and working extensively with relational databases. I’ve contributed to performance improvements, refactored legacy systems for maintainability, and helped establish development best practices across my team. I bring that same experience to every client project.
          </p>
        </div>
      </div>

      <div className="page-block">
        <h2 className="page-subheading">What I care about</h2>
        <ul className="about-list">
          {INTERESTS.map((item) => (
            <li key={item}>
              <span className="about-list-icon" aria-hidden>→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="page-block">
        <h2 className="page-subheading">What I build</h2>
        <ServiceList />
      </div>

      <div className="page-block">
        <h2 className="page-subheading">How I work</h2>
        <ol className="page-steps">
          {PROCESS.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="page-block">
        <h2 className="page-subheading">What you can expect</h2>
        <ul className="page-grid">
          {VALUES.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="page-cta">
        <p>Have a project in mind?</p>
        <a href="/contact/" className="hero-cta hero-cta-primary">
          Let’s talk
        </a>
        <a href="/work/" className="hero-cta hero-cta-secondary">
          See case studies
        </a>
      </div>
    </section>
  )
}
