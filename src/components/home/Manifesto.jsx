import { useLayoutEffect, useRef } from 'react'
import site from '../../data/site.json'
import { gsap, FULL_MOTION } from '../../lib/motion'

// MANIFESTO (pinned): words fill from 20% to 100% opacity while scrolling. Text: src/data/site.json -> manifesto.
export default function Manifesto() {
  const root = useRef(null)
  const words = site.manifesto.split(' ')

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add(FULL_MOTION, () => {
        gsap.fromTo('.mf-word', { opacity: 0.2 }, {
          opacity: 1, stagger: 0.1, ease: 'none',
          scrollTrigger: { trigger: '.mf-pin', start: 'top top', end: '+=160%', scrub: 0.6, pin: true, anticipatePin: 1 },
        })
      })
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('.mf-word', { opacity: 0.2 }, {
          opacity: 1, stagger: 0.1, ease: 'none',
          scrollTrigger: { trigger: '.mf-text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        })
      })
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.from('.mf-text', { autoAlpha: 0, duration: 1, scrollTrigger: { trigger: '.mf-text', start: 'top 85%' } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative bg-ink" aria-labelledby="manifesto-label">
      <div>
        <div className="mf-pin flex min-h-[100svh] items-center py-24">
          <div className="container-x">
            <p id="manifesto-label" className="eyebrow mb-10 flex items-center gap-4"><span className="h-px w-12 bg-bronze" />Our manifesto</p>
            <p className="mf-text display text-[clamp(2.1rem,5.4vw,6.4rem)] leading-[1.02]">
              {words.map((w, i) => (
                <span key={i} className={`mf-word inline-block ${/generations/.test(w) ? 'text-bronze' : ''}`}>{w}{i < words.length - 1 ? '\u00A0' : ''}</span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
