// Central GSAP setup + motion helpers. All plugins are registered once here.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(ScrollTrigger, Flip)
gsap.defaults({ ease: 'expo.out', duration: 1 })

const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches
export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const isFinePointer = () => mq('(hover: hover) and (pointer: fine)')
export const isMobile = () => mq('(max-width: 767px)')
// Full cinematic motion (pins, parallax, horizontal reel) only when this matches
export const FULL_MOTION = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'
export const fullMotion = () => mq(FULL_MOTION)

// Shared Lenis instance (set in App). null when reduced motion is on.
export const lenisRef = { current: null }
export function scrollToTop() {
  if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}
export function stopScroll(stop) {
  if (lenisRef.current) stop ? lenisRef.current.stop() : lenisRef.current.start()
  document.documentElement.style.overflow = stop ? 'hidden' : ''
}

// Flip hand-off between a works card and the project hero
export const flipStore = { state: null, slug: null }

let refreshTimer
export function queueRefresh(delay = 150) {
  clearTimeout(refreshTimer)
  refreshTimer = setTimeout(() => {
    ScrollTrigger.sort()
    ScrollTrigger.refresh()
  }, delay)
}

export { gsap, ScrollTrigger, Flip }
