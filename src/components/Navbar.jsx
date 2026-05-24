import { useState, useEffect } from 'react'
import { useScrollSpy } from '../hooks/useScrollSpy'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'About', href: 'about' },
  { label: 'Skills', href: 'skills' },
  { label: 'Projects', href: 'projects' },
  { label: 'Contact', href: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useScrollSpy(['hero', 'about', 'skills', 'projects', 'contact'])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={`${styles.nav} container`}>
        <button className={styles.logo} onClick={() => scrollTo('hero')}>
          <span className={styles.logoText}>{'<2026'}</span>
          <span className={styles.logoDot}>/</span>
          <span className={styles.logoText}>{'>'}</span>
        </button>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <button
                className={`${styles.link} ${activeId === href ? styles.active : ''}`}
                onClick={() => scrollTo(href)}
              >
                <span className={styles.linkNum}>
                  {String(NAV_LINKS.indexOf(NAV_LINKS.find(l => l.href === href)) + 1).padStart(2, '0')}.
                </span>
                {label}
              </button>
            </li>
          ))}
          <li>
            <a
              href="src\resume.pdf"
              target="_blank"
              rel="noreferrer"
              className={styles.resumeBtn}
            >
              Resume
            </a>
          </li>
        </ul>

        <button
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  )
}
