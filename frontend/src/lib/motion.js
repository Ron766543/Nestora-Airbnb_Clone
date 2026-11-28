import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

// People who turned off animations in their system settings should not get them here
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
