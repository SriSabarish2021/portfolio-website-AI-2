import { useEffect, useRef, useState, useMemo } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { projects } from '../data/portfolio'
import '../styles/Projects.css'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'React', 'Vanilla JS', 'API Project', 'Utility', 'Game', 'WordPress']

const Projects = () => {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)
  const headerRef = useRef(null)
  const [filter, setFilter] = useState('All')
  const [visible, setVisible] = useState(12)

  const filtered = useMemo(() => {
    if (filter === 'All') return projects
    return projects.filter(p => p.category === filter || p.tags.some(t => t === filter))
  }, [filter])

  useEffect(() => {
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
  }, [])

  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll('.proj-card')
    gsap.fromTo(cards,
      { y: 40, opacity: 0, scale: 0.95 },
      {
        y: 0, opacity: 1, scale: 1,
        stagger: 0.05,
        duration: 0.5,
        ease: 'power2.out'
      }
    )
  }, [filter, visible])

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="projects__header" ref={headerRef}>
          <div className="section-tag">My Work</div>
          <h2 className="section-heading">
            30+ Projects <span>&</span><br />
            Counting
          </h2>
        </div>

        {/* Filter bar */}
        <div className="projects__filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'filter-btn--active' : ''}`}
              onClick={() => { setFilter(cat); setVisible(12) }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="projects__grid" ref={gridRef}>
          {filtered.slice(0, visible).map(proj => (
            <article className="proj-card" key={proj.id} data-cursor="true">
              <div className="proj-card__img-wrap">
                <div className="proj-card__img-bg" />
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="proj-card__img"
                  loading="lazy"
                  onError={e => { e.target.style.display = 'none' }}
                />
                <div className="proj-card__overlay">
                  <a
                    href={proj.siteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj-card__link"
                    aria-label="View live site"
                  >
                    <FiExternalLink size={16} />
                    Live
                  </a>
                  {proj.codeHref && (
                    <a
                      href={proj.codeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-card__link proj-card__link--ghost"
                      aria-label="View source code"
                    >
                      <FiGithub size={16} />
                      Code
                    </a>
                  )}
                </div>
              </div>
              <div className="proj-card__body">
                <div className="proj-card__cat">{proj.category}</div>
                <h3 className="proj-card__title">{proj.title}</h3>
                <div className="proj-card__tags">
                  {proj.tags.map(tag => (
                    <span key={tag} className="proj-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load more */}
        {visible < filtered.length && (
          <div className="projects__load-more">
            <button
              className="load-more-btn"
              onClick={() => setVisible(v => v + 9)}
            >
              Load More Projects ({filtered.length - visible} remaining)
            </button>
          </div>
        )}

        {/* GitHub CTA */}
        <div className="projects__github-cta">
          <p>Want to see all my code?</p>
          <a
            href="https://github.com/SriSabarish2021"
            target="_blank"
            rel="noopener noreferrer"
            className="github-cta-btn"
          >
            <FiGithub size={16} />
            Explore on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
