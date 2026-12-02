import { ContactLinks } from '../components/Contact'
import '../components/Contact.css'
import './Page.css'

const INCLUDE = [
  'What your business does and who your customers are',
  'What you want built — a new site, a redesign, an app, or a tool',
  'Any sites or apps you like the look or feel of',
  'Your timeline and budget, if you have them in mind',
]

const NEXT_STEPS = [
  {
    title: 'I reply',
    text: 'I’ll read through your message and follow up with any questions.',
  },
  {
    title: 'A quick call',
    text: 'I set up a short call with you to go over your goals and what you need.',
  },
  {
    title: 'You get a plan',
    text: 'I put together a scope and estimate so you know exactly what you’re getting.',
  },
]

export default function ContactPage() {
  return (
    <section className="contact page">
      <p className="section-title">Contact</p>
      <h1 className="section-heading">Get in touch</h1>
      <p className="section-sub contact-lead">
        Hiring, or have a project in mind? Send me a note and I’ll get back to you. Based in Birmingham, AL.
      </p>

      <ContactLinks />

      <div className="page-block">
        <h2 className="page-subheading">What to include</h2>
        <ul className="about-list page-checklist">
          {INCLUDE.map((item) => (
            <li key={item}>
              <span className="about-list-icon" aria-hidden>→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="page-block">
        <h2 className="page-subheading">What happens next</h2>
        <ol className="page-steps">
          {NEXT_STEPS.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
