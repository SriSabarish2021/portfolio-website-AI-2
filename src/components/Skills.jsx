import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skills } from '../data/portfolio'
import '../styles/Skills.css'

gsap.registerPlugin(ScrollTrigger)

const categories = [
  { key: 'frontend', label: 'Front-End', icon: '◈' },
  { key: 'backend', label: 'Back-End', icon: '◎' },
  { key: 'tools', label: 'Tools', icon: '◉' },
  { key: 'softSkills', label: 'Soft Skills', icon: '◐' },
  { key: 'libraries', label: 'Libraries', icon: '◑' },
]

const Skills = () => {
  const sectionRef = useRef(null)
  const [active, setActive] = useState('frontend')
  const barsRef = useRef([])
  const headingRef = useRef(null)
  const prevCategory = useRef('frontend')

  useEffect(() => {
    gsap.fromTo(headingRef.current?.children,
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
    // Animate skill bars on category change
    const currentBars = barsRef.current.filter(Boolean)
    
    gsap.fromTo('.skill-bar-fill',
      { scaleX: 0, transformOrigin: 'left' },
      {
        scaleX: 1,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.1
      }
    )

    gsap.fromTo('.skill-item',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.07, duration: 0.5, ease: 'power2.out' }
    )
  }, [active])

  const activeSkills = skills[active] || []

  return (
    <section className="skills-section" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="skills__header" ref={headingRef}>
          <div className="section-tag">My Arsenal</div>
          <h2 className="section-heading">
            Technical <span>Skills</span>
          </h2>
        </div>

        <div className="skills__layout">
          {/* Category tabs */}
          <div className="skills__tabs">
            {categories.map(cat => (
              <button
                key={cat.key}
                className={`skill-tab ${active === cat.key ? 'skill-tab--active' : ''}`}
                onClick={() => setActive(cat.key)}
              >
                <span className="skill-tab__icon">{cat.icon}</span>
                <span className="skill-tab__label">{cat.label}</span>
                {active === cat.key && <div className="skill-tab__indicator" />}
              </button>
            ))}
          </div>

          {/* Skills display */}
          <div className="skills__display">
            <div className="skills__category-heading">
              {categories.find(c => c.key === active)?.label} Skills
            </div>
            <div className="skills__list">
              {activeSkills.map((skill, i) => (
                <div className="skill-item" key={skill.name}>
                  <div className="skill-item__header">
                    <span className="skill-item__name">{skill.name}</span>
                    <span className="skill-item__pct">{skill.level}%</span>
                  </div>
                  <div className="skill-item__track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: skill.level + '%' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Tech icons visual */}
            <div className="skills__icons-row">
              {activeSkills.map(skill => (
                <div className="skill-pill" key={skill.name + '-pill'}>
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional visual — All skills summary */}
        <div className="skills__summary">
          {Object.entries(skills).flatMap(([cat, items]) =>
            items.map(s => (
              <div key={cat + s.name} className="skills__tag">
                {s.name}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default Skills
