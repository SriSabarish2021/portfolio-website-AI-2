import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'
import { personalInfo } from '../data/portfolio'
import '../styles/Footer.css'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

const Footer = () => {
  const footerRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(footerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true
        }
      }
    )
  }, [])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer__top-line" />
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-s">S</span>ri Sabarish
            </div>
            <p className="footer__tagline">
              Crafting purposeful digital experiences — one line of code at a time.
            </p>
            <div className="footer__socials">
              <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="GitHub">
                <FiGithub size={17} />
              </a>
              <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="LinkedIn">
                <FiLinkedin size={17} />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="footer__social" aria-label="Email">
                <FiMail size={17} />
              </a>
              <a href={`tel:${personalInfo.phone}`} className="footer__social" aria-label="Phone">
                <FiPhone size={17} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div className="footer__col">
            <h4 className="footer__col-title">Navigation</h4>
            <ul className="footer__nav">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a className="footer__nav-link" onClick={() => scrollTo(link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__contact-list">
              <li>
                <a href={`mailto:${personalInfo.email}`} className="footer__contact-item">
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a href={`tel:${personalInfo.phone}`} className="footer__contact-item">
                  {personalInfo.phone}
                </a>
              </li>
              <li className="footer__contact-item footer__contact-item--plain">
                {personalInfo.place}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Sri Sabarish N. All rights reserved.
          </p>
          <p className="footer__built">
            Built with <span>React + GSAP + Vite</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
