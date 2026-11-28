import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion'

// Fades its children in as they scroll into view
export default function Reveal({ children, className = '', delay = 0, y = 36 }) {
  const box = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    // gsap.context lets us undo the animation cleanly when React re-runs the effect
    const ctx = gsap.context(() => {
      gsap.from(box.current, {
        opacity: 0,
        y,
        duration: 0.7,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: box.current, start: 'top 90%', once: true },
      })
    }, box)

    return () => ctx.revert()
  }, [delay, y])

  return <div ref={box} className={className}>{children}</div>
}
