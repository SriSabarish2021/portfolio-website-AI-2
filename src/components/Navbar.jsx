import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { HiMoon, HiSun, HiBars3, HiXMark } from 'react-icons/hi2'
import '../styles/Navbar.css'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = ({ dark, setDark }) => {
  const navRef = useRef(null)
  const mobileMenuRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
    )

    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      // Update active section
      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuRef.current) {
      if (menuOpen) {
        gsap.fromTo(mobileMenuRef.current,
          { xPercent: 100, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
        )
        gsap.fromTo('.mobile-link',
          { x: 40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.4, stagger: 0.07, ease: 'power2.out', delay: 0.15 }
        )
      } else {
        gsap.to(mobileMenuRef.current, { xPercent: 100, opacity: 0, duration: 0.4, ease: 'power3.in' })
      }
    }
  }, [menuOpen])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} ref={navRef}>
        <div className="navbar__container">
          <a className="navbar__logo" onClick={() => scrollTo('#hero')}>
            <span className="logo-s">S</span>ri Sabarish
          </a>

          <ul className="navbar__links">
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  className={`nav-link ${active === link.href.slice(1) ? 'nav-link--active' : ''}`}
                  onClick={() => scrollTo(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <button
              className="theme-toggle"
              onClick={() => setDark(d => !d)}
              aria-label="Toggle theme"
            >
              {dark ? <HiSun size={18} /> : <HiMoon size={18} />}
            </button>
            <a
              className="hire-btn"
              href="mailto:srisabarish003@gmail.com"
            >
              Hire Me
            </a>
            <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              {menuOpen ? <HiXMark size={22} /> : <HiBars3 size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className="mobile-menu" ref={mobileMenuRef} style={{ display: menuOpen ? 'flex' : 'none' }}>
        <div className="mobile-menu__inner">
          {navLinks.map(link => (
            <a
              key={link.href}
              className="mobile-link"
              onClick={() => scrollTo(link.href)}
            >
              <span className="mobile-link__num">0{navLinks.indexOf(link) + 1}</span>
              {link.label}
            </a>
          ))}
          <div className="mobile-menu__footer">
            <a href="mailto:srisabarish003@gmail.com" className="mobile-email">srisabarish003@gmail.com</a>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
