import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiPhone, FiLinkedin, FiGithub, FiMail, FiSend, FiCheck } from 'react-icons/fi'
import { personalInfo } from '../data/portfolio'
import '../styles/Contact.css'

gsap.registerPlugin(ScrollTrigger)

const contactLinks = [
  { icon: FiPhone, label: 'Call Me', value: '+91 80155-70575', href: 'tel:+91-8015570575' },
  { icon: FiMail, label: 'Email Me', value: 'srisabarish003@gmail.com', href: 'mailto:srisabarish003@gmail.com' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'sri-sabarish-b922222a5', href: personalInfo.linkedinUrl },
  { icon: FiGithub, label: 'GitHub', value: 'SriSabarish2021', href: personalInfo.githubUrl },
]

const Contact = () => {
  const sectionRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo([leftRef.current, rightRef.current],
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      gsap.fromTo('.form-error', { x: -8 }, { x: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out' })
      return
    }
    setErrors({})
    setSubmitting(true)
    // Simulate submission
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
    }, 1200)
  }

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact__grid">
          {/* Left side */}
          <div className="contact__left" ref={leftRef}>
            <div className="section-tag">Get in Touch</div>
            <h2 className="section-heading">
              Let's Build<br />
              Something <span>Great</span>
            </h2>

            <p className="contact__intro">
              Open for freelance projects, collaborations, and full-time opportunities. 
              Drop a message and I'll get back to you within 24 hours.
            </p>

            <div className="contact__links">
              {contactLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__link-item"
                >
                  <div className="contact__link-icon">
                    <link.icon size={16} />
                  </div>
                  <div className="contact__link-text">
                    <span className="link-label">{link.label}</span>
                    <span className="link-value">{link.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right side — form */}
          <div className="contact__right" ref={rightRef}>
            {submitted ? (
              <div className="contact__success">
                <div className="success-icon">
                  <FiCheck size={28} />
                </div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. I'll respond within 24 hours.</p>
                <button
                  className="contact__btn contact__btn--ghost"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    placeholder="Sri Sabarish"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-msg">Message</label>
                  <textarea
                    id="contact-msg"
                    className={`form-input form-textarea ${errors.message ? 'form-input--error' : ''}`}
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className={`contact__btn contact__btn--primary ${submitting ? 'contact__btn--loading' : ''}`}
                  disabled={submitting}
                >
                  {submitting ? (
                    <span className="btn-spinner" />
                  ) : (
                    <>
                      Send Message
                      <FiSend size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
