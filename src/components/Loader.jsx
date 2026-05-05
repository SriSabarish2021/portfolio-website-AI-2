import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import '../styles/Loader.css'

const Loader = ({ onComplete }) => {
  const loaderRef = useRef(null)
  const fillRef = useRef(null)
  const counterRef = useRef(null)
  const nameRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()
    const obj = { val: 0 }

    tl.to(obj, {
      val: 100,
      duration: 1.8,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(obj.val)
        if (fillRef.current) fillRef.current.style.width = v + '%'
        if (counterRef.current) counterRef.current.textContent = v + '%'
      }
    })
    .to(nameRef.current, { y: -10, opacity: 0.6, duration: 0.3, ease: 'power1.in' }, '-=0.3')
    .to(loaderRef.current, {
      yPercent: -100,
      duration: 0.9,
      ease: 'power4.inOut',
      onComplete
    }, '+=0.15')

    return () => tl.kill()
  }, [onComplete])

  return (
    <div className="page-loader" ref={loaderRef}>
      <div className="loader-name" ref={nameRef}>
        Sri <span>Sabarish</span>
      </div>
      <div className="loader-bar">
        <div className="loader-bar-fill" ref={fillRef} />
      </div>
      <div className="loader-counter" ref={counterRef}>0%</div>
    </div>
  )
}

export default Loader
