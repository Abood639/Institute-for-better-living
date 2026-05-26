'use client'
import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Our Team', href: '/team' },
  { label: 'Insurance', href: '/insurance' },
  { label: 'Contact Us', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [pathname, setPathname] = useState('/')

  useEffect(() => {
    setPathname(window.location.pathname)
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <a href="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="1.5" />
              <path d="M9 14C9 11.2 11.2 9 14 9s5 2.2 5 5-2.2 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="14" cy="14" r="2" fill="currentColor" />
            </svg>
          </span>
          <span className={styles.logoText}>
            <span className={styles.logoTop}>Institute for</span>
            <span className={styles.logoBottom}>Better Living</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className={styles.links}>
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className={`${styles.link} ${pathname === link.href ? styles.activeLink : ''}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className={styles.actions}>
          <a href="tel:6468830734" className={styles.phone}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 2h2.2l1 2.5-1.3 1.3A8 8 0 0 0 9.2 10.6l1.3-1.3L13 10.3v2.2C13 12.8 10.5 14 9 14A11 11 0 0 1 0 5C0 3.5 1.2 1 2.5 1v1z" fill="currentColor"/>
            </svg>
            (646) 883-0734
          </a>
          <a href="/contact" className="btn-primary" style={{ padding: '10px 20px', fontSize: '13px' }}>
            Book Appointment
          </a>
        </div>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        {navLinks.map((link) => (
          <a 
            key={link.label} 
            href={link.href} 
            className={`${styles.mobileLink} ${pathname === link.href ? styles.activeMobileLink : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a href="tel:6468830734" className={styles.mobilePhone}>(646) 883-0734</a>
        <a href="/contact" className="btn-primary" style={{ alignSelf: 'center' }} onClick={() => setMenuOpen(false)}>
          Book Appointment
        </a>
      </div>
    </nav>
  )
}
