import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiArrowDown } from 'react-icons/hi2'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { personalInfo } from '../data/portfolio'
import '../styles/Hero.css'

gsap.registerPlugin(ScrollTrigger)

const roles = personalInfo.taglines

const Hero = () => {
  const heroRef = useRef(null)
  const headRef = useRef(null)
  const subRef = useRef(null)
  const descRef = useRef(null)
  const btnsRef = useRef(null)
  const imgRef = useRef(null)
  const orbs = useRef([])
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [typing, setTyping] = useState(true)

  // Typewriter effect
  useEffect(() => {
    let timeout
    const currentRole = roles[roleIndex]
    if (typing) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => setDisplayText(currentRole.slice(0, displayText.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 40)
      } else {
        setRoleIndex(i => (i + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayText, typing, roleIndex])

  // GSAP entrance
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 })

    tl.fromTo(headRef.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }
    )
    .fromTo(subRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(descRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo(btnsRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(imgRef.current,
      { scale: 0.8, opacity: 0, rotateY: -20 },
      { scale: 1, opacity: 1, rotateY: 0, duration: 1.2, ease: 'power4.out' },
      '-=1.2'
    )

    // Floating orb animation
    orbs.current.forEach((orb, i) => {
      if (!orb) return
      gsap.to(orb, {
        y: i % 2 === 0 ? -25 : 20,
        x: i % 2 === 0 ? 15 : -10,
        duration: 3 + i * 0.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: i * 0.3
      })
    })

    // Parallax on scroll
    gsap.to(imgRef.current, {
      y: 80,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
      }
    })

    return () => tl.kill()
  }, [])

  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero" ref={heroRef}>
      {/* Background orbs */}
      <div className="hero__orbs">
        <div className="hero__orb hero__orb--1" ref={el => orbs.current[0] = el} />
        <div className="hero__orb hero__orb--2" ref={el => orbs.current[1] = el} />
        <div className="hero__orb hero__orb--3" ref={el => orbs.current[2] = el} />
      </div>

      {/* Grid lines */}
      <div className="hero__grid" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="hero__grid-line" />
        ))}
      </div>

      <div className="hero__container container">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <div className="hero__dot" />
            <span>Available for Freelance</span>
          </div>

          <h1 className="hero__name" ref={headRef}>
            <span className="hero__name-greeting">Hello, I'm</span>
            <span className="hero__name-main">Sri Sabarish<span className="hero__period">.</span></span>
          </h1>

          <div className="hero__role" ref={subRef}>
            <span className="hero__role-text">{displayText}</span>
            <span className="hero__cursor-blink">|</span>
          </div>

          <p className="hero__desc" ref={descRef}>
            A passionate web developer from <strong>Chennai</strong> crafting dynamic, 
            user-focused digital experiences with 4+ years of hands-on building.
          </p>

          <div className="hero__actions" ref={btnsRef}>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__btn hero__btn--primary"
            >
              Download CV
              <span className="btn-arrow">→</span>
            </a>
            <button className="hero__btn hero__btn--secondary" onClick={scrollDown}>
              View Work
            </button>
            <div className="hero__socials">
              <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                <FiGithub size={18} />
              </a>
              <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <FiLinkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__visual" ref={imgRef}>
          <div className="hero__img-frame">
            <div className="hero__img-inner">
              <img
                src="https://ik.imagekit.io/fu0jk2cou/myimg.png"
                alt="Sri Sabarish"
                className="hero__img"
                onError={(e) => { e.target.style.display = 'none' }}
              />
              <div className="hero__img-fallback">SS</div>
            </div>
            <div className="hero__img-decoration" />
            <div className="hero__img-border" />
          </div>
          {/* Floating stat card */}
          <div className="hero__stat-card hero__stat-card--1">
            <span className="stat-num">30+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="hero__stat-card hero__stat-card--2">
            <span className="stat-num">4+</span>
            <span className="stat-label">Years Exp.</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button className="hero__scroll" onClick={scrollDown} aria-label="Scroll down">
        <HiArrowDown size={16} />
      </button>

      {/* Marquee */}
      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="hero__marquee-item">
              React <span>·</span> JavaScript <span>·</span> TypeScript <span>·</span> Node.js <span>·</span> CSS3 <span>·</span> HTML5 <span>·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
