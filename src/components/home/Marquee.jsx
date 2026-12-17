import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/motion'

// MARQUEE: endless outlined strip that speeds up (and flips direction) with scroll velocity. Text below.
const TEXT = ['Real Estate', 'Construction', 'Government Projects']

export default function Marquee() {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.marquee-track')
      const tweens = rows.map((row, i) =>
        gsap.fromTo(row, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 28 + i * 6, ease: 'none', repeat: -1 }))
      tweens.forEach((t) => t.totalTime(t.duration() * 50)) // head-start so reversing never hits time 0
      let dir = 1
      let boost = 1
      ScrollTrigger.create({
        trigger: root.current, start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => {
          dir = self.direction
          boost = Math.max(boost, 1 + Math.min(Math.abs(self.getVelocity()) / 220, 8))
        },
      })
      const tick = () => {
        boost += (1 - boost) * 0.06
        tweens.forEach((t) => t.timeScale(boost * dir))
      }
      gsap.ticker.add(tick)
      return () => gsap.ticker.remove(tick)
    }, root)
    return () => ctx.revert()
  }, [])

  const strip = (
    <>
      {[0, 1].map((k) => (
        <span key={k} className="flex shrink-0 items-center" aria-hidden={k === 1 ? true : undefined}>
          {TEXT.concat(TEXT).map((t, i) => (
            <span key={i} className="flex items-center">
              <span className="display outline-text whitespace-nowrap px-6 text-[3.75rem] leading-none md:px-10 md:text-[8rem] lg:text-[10rem]">{t}</span>
              <span className="text-4xl text-bronze md:text-6xl" aria-hidden="true">•</span>
            </span>
          ))}
        </span>
      ))}
    </>
  )

  return (
    <section ref={root} className="relative overflow-hidden border-y border-ivory/10 bg-ink py-10 md:py-16" aria-label="Real estate, construction, government projects">
      <div className="marquee-track">{strip}</div>
      <div className="marquee-track mt-4 opacity-40 md:mt-6" aria-hidden="true">{strip}</div>
    </section>
  )
}
