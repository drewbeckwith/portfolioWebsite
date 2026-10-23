import './Contact.css'

export function ContactLinks() {
  return (
    <div className="contact-links">
      <a href="mailto:drewbeckwith12@gmail.com" className="contact-link">
        <span className="contact-link-label">Email</span>
        <span className="contact-link-value">drewbeckwith12@gmail.com</span>
      </a>
      <a href="tel:+12565201411" className="contact-link">
        <span className="contact-link-label">Phone</span>
        <span className="contact-link-value">(256) 520-1411</span>
      </a>
      <a
        href="https://www.linkedin.com/in/drew-beckwith-522292200/"
        className="contact-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="contact-link-label">LinkedIn</span>
        <span className="contact-link-value">linkedin.com/in/drew-beckwith-522292200</span>
      </a>
    </div>
  )
}

// Home page preview — more detail lives on /contact/
export default function Contact() {
  return (
    <section id="contact" className="contact contact-preview">
      <p className="section-title">Contact</p>
      <h2 className="section-heading">Get in touch</h2>
      <p className="section-sub contact-lead">
        Have a project in mind? Tell me what you’re building and I’ll get back to you.
      </p>
      <ContactLinks />
      <a href="/contact/" className="section-more">
        What to include in your message →
      </a>
    </section>
  )
}
