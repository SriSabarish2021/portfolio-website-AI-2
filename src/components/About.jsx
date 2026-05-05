import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiDownload, FiMail } from 'react-icons/fi'
import { personalInfo } from '../data/portfolio'
import '../styles/About.css'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  const sectionRef = useRef(null)
  const statsRef = useRef([])
  const imgRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Slide in image
      gsap.fromTo(imgRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true
          }
        }
      )

      // Slide in content
      gsap.fromTo(contentRef.current.children,
        { x: 60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true
          }
        }
      )

      // Count up stats
      statsRef.current.forEach(stat => {
        if (!stat) return
        const target = parseFloat(stat.dataset.target)
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stat,
            start: 'top 80%',
            once: true
          },
          onUpdate: () => {
            stat.textContent = Math.round(obj.val) + '+'
          }
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">
          {/* Image side */}
          <div className="about__img-side" ref={imgRef}>
            <div className="about__img-wrap">
              <div className="about__img-outer">
                <img
                  src="https://ik.imagekit.io/fu0jk2cou/myimg.png"
                  alt="Sri Sabarish"
                  className="about__img"
                  onError={(e) => { e.target.parentElement.style.background = 'var(--parchment)' }}
                />
                <div className="about__img-fallback-text">SS</div>
              </div>
              <div className="about__img-border" />
              <div className="about__experience-badge">
                <span className="exp-num">4+</span>
                <span className="exp-txt">Years<br/>Experience</span>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="about__content" ref={contentRef}>
            <div className="section-tag">About Me</div>

            <h2 className="section-heading">
              Crafting Digital<br />
              <span>Experiences</span>
            </h2>

            <p className="about__bio">
              I'm a front-end developer and technology enthusiast based in <strong>Chennai, India</strong>. 
              With over 4 years of building web solutions, I specialise in creating fast, 
              accessible, and visually refined interfaces that users love.
            </p>

            <div className="about__info-grid">
              {[
                ['Name', personalInfo.name],
                ['Date of Birth', personalInfo.dob],
                ['Email', personalInfo.email],
                ['Phone', personalInfo.phone],
                ['Degree', personalInfo.degree],
                ['Place', personalInfo.place],
                ['Interest', 'Coding Dojos'],
                ['LinkedIn', personalInfo.linkedin],
              ].map(([key, val]) => (
                <div key={key} className="about__info-row">
                  <span className="info-key">{key}</span>
                  <span className="info-val">{val}</span>
                </div>
              ))}
            </div>

            <div className="about__cta">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="about__btn about__btn--primary"
              >
                <FiDownload size={15} />
                Resume
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="about__btn about__btn--ghost"
              >
                <FiMail size={15} />
                Let's Talk
              </a>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="about__stats">
          {personalInfo.stats.map((stat, i) => (
            <div className="about__stat" key={i}>
              <span
                className="stat-big-num"
                ref={el => statsRef.current[i] = el}
                data-target={parseInt(stat.number)}
              >
                {stat.number}
              </span>
              <span className="stat-big-label">{stat.label}</span>
              {i < personalInfo.stats.length - 1 && <div className="stat-divider" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
