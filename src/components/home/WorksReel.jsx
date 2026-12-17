import { useLayoutEffect, useRef, useState } from 'react'
import projects from '../../data/projects.json'
import { gsap, FULL_MOTION } from '../../lib/motion'
import FillWord from '../FillWord'
import ProjectCard from '../ProjectCard'

// SELECTED WORKS: pins and scrolls the cards horizontally (desktop). Mobile / reduced motion = native swipe.
// Which projects appear: the first 6 in src/data/projects.json
const items = projects.slice(0, 6)
const pad = (n) => String(n).padStart(2, '0')

export default function WorksReel() {
  const root = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)
  const [current, setCurrent] = useState(1)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add(FULL_MOTION, () => {
        const el = track.current
        const distance = () => el.scrollWidth - window.innerWidth
        gsap.to(el, {
          x: () => -distance(), ease: 'none',
          scrollTrigger: {
            trigger: '.reel-pin', start: 'top top', end: () => `+=${distance()}`,
            pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: (self) => {
              gsap.set(bar.current, { scaleX: self.progress })
              setCurrent(Math.min(items.length, Math.max(1, Math.round(self.progress * (items.length - 1)) + 1)))
            },
          },
        })
      })
      mm.add('(max-width: 767px), (prefers-reduced-motion: reduce)', () => {
        const el = track.current
        const onScroll = () => {
          const max = el.scrollWidth - el.clientWidth
          const p = max > 0 ? el.scrollLeft / max : 0
          gsap.set(bar.current, { scaleX: p })
          setCurrent(Math.round(p * (items.length - 1)) + 1)
        }
        el.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => el.removeEventListener('scroll', onScroll)
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative bg-ink" aria-labelledby="works-title">
      <div>
        <div className="reel-pin flex flex-col justify-center overflow-hidden py-24 md:min-h-[100svh]">
          <div className="container-x flex items-end justify-between gap-6">
            <h2 id="works-title" className="display text-big" data-lines>
              <span className="line-mask"><span className="line-inner">Selected <FillWord>Works</FillWord></span></span>
            </h2>
            <p className="display shrink-0 text-2xl tabular-nums md:text-4xl" aria-live="polite">
              <span className="text-bronze">{pad(current)}</span> <span className="text-ivory/40">/ {pad(items.length)}</span>
            </p>
          </div>
          <div
            ref={track}
            className="reel-track mt-12 flex gap-6 px-5 md:mt-16 md:gap-10 md:px-10 lg:px-14 max-md:reel-native motion-reduce:reel-native scroll-px-5 md:scroll-px-10"
            data-cursor="drag"
          >
            {items.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} className="w-[82vw] shrink-0 sm:w-[420px] md:w-[520px]" imgClass="h-[58vw] sm:h-[360px] md:h-[440px]" />
            ))}
            <div className="hidden w-[10vw] shrink-0 md:block" aria-hidden="true" />
          </div>
          <div className="container-x mt-10">
            <div className="h-px w-full bg-ivory/15"><div ref={bar} className="h-[2px] origin-left -translate-y-[0.5px] bg-bronze" style={{ transform: 'scaleX(0)' }} /></div>
          </div>
        </div>
      </div>
    </section>
  )
}
