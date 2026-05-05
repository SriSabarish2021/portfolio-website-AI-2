import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiExternalLink } from 'react-icons/fi'
import { certifications } from '../data/portfolio'
import '../styles/Certifications.css'

gsap.registerPlugin(ScrollTrigger)

const Certifications = () => {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current?.children,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true
          }
        }
      )

      gsap.fromTo('.cert-card',
        { y: 50, opacity: 0, rotateX: 15 },
        {
          y: 0, opacity: 1, rotateX: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            once: true
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="certs-section" id="certifications" ref={sectionRef}>
      <div className="container">
        <div className="certs__header" ref={headerRef}>
          <div className="section-tag">Credentials</div>
          <h2 className="section-heading">
            My <span>Certifications</span>
          </h2>
          <p className="certs__sub">
            12+ industry certifications from Google, NPTEL, Coursera, Infosys & more.
          </p>
        </div>

        <div className="certs__grid" ref={gridRef}>
          {certifications.map(cert => (
            <article className="cert-card" key={cert.id}>
              <div className="cert-card__img-wrap">
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="cert-card__img"
                  loading="lazy"
                  onError={e => { e.target.style.display = 'none' }}
                />
                <div className="cert-card__shine" />
              </div>
              <div className="cert-card__body">
                <div className="cert-card__issuer">{cert.issuer}</div>
                <h3 className="cert-card__name">{cert.name}</h3>
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-card__view"
                >
                  View Certificate <FiExternalLink size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
