import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">
          © {year} Drew Beckwith — Beckwith Drew It Up
        </p>
        <nav className="footer-nav" aria-label="Footer">
          <a href="/work/">Case studies</a>
          <a href="/about/">About</a>
          <a href="/contact/">Contact</a>
        </nav>
      </div>
    </footer>
  )
}
