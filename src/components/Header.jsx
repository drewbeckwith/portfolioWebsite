import { useState } from 'react'
import './Header.css'

const NAV_LINKS = [
  { label: 'Case studies', href: '/work/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <a href="/" className="header-logo" aria-label="Drew Beckwith, home">
        <span className="header-logo-bracket">&lt;</span>
        <span className="header-logo-text">Drew Beckwith</span>
        <span className="header-logo-bracket">/&gt;</span>
      </a>

      <button
        type="button"
        className="header-menu-btn"
        aria-expanded={menuOpen}
        aria-controls="nav-menu"
        aria-label="Toggle menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span className="header-menu-icon" data-open={menuOpen} />
        <span className="header-menu-icon" data-open={menuOpen} />
        <span className="header-menu-icon" data-open={menuOpen} />
      </button>

      <nav id="nav-menu" aria-label="Main" className={`header-nav ${menuOpen ? 'header-nav-open' : ''}`}>
        <ul className="header-nav-list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="header-nav-link"
                aria-current={window.location.pathname === href ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
