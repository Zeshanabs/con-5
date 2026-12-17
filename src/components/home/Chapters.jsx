import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import chapters from '../../data/chapters.json'
import { gsap, ScrollTrigger, FULL_MOTION } from '../../lib/motion'
import { Icon } from '../Icons'

// THREE CHAPTERS (pinned, stacked): each full-screen card pins and the next one scrolls over it.
// Content: src/data/chapters.json
export default function Chapters() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.chapter')
      const mm = gsap.matchMedia()
      mm.add(FULL_MOTION, () => {
        cards.forEach((card, i) => {
          const img = card.querySelector('.chapter-img')
          // slow zoom of the image inside each card
          gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } })
          if (i === cards.length - 1) return
          // pin this card until the last card reaches the top; the next card slides over it
          ScrollTrigger.create({ trigger: card, start: 'top top', endTrigger: cards[cards.length - 1], end: 'top top', pin: true, pinSpacing: false })
          gsap.to(card.querySelector('.chapter-inner'), {
            scale: 0.9, opacity: 0.35, borderRadius: 24, ease: 'none',
            scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true },
          })
        })
      })
      mm.add('(max-width: 767px), (prefers-reduced-motion: reduce)', () => {
        cards.forEach((card) => gsap.from(card.querySelector('.chapter-content'), { autoAlpha: 0, y: 30, duration: 1, scrollTrigger: { trigger: card, start: 'top 70%' } }))
      })

    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative bg-ink" aria-label="What we do">
      {chapters.map((c) => (
        <div key={c.number}>
          <article className="chapter relative h-[100svh] overflow-hidden" aria-labelledby={`chapter-${c.slug}`}>
            <div className="chapter-inner absolute inset-0 overflow-hidden bg-navy will-change-transform">
              <img src={c.image} alt={`${c.title} — Kharal's Ventures`} loading="lazy" className="chapter-img absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent" />
              <div className="chapter-content container-x relative flex h-full flex-col justify-end pb-14 pt-28 md:pb-20">
                <div className="flex items-start justify-between">
                  <span className="display outline-text text-[7rem] leading-none md:text-[14rem] lg:text-[17rem]" aria-hidden="true">{c.number}</span>
                  <p className="hidden text-right md:block">
                    <span className="display block text-5xl text-bronze lg:text-7xl">{c.stat}</span>
                    <span className="eyebrow text-ivory/70">{c.statLabel}</span>
                  </p>
                </div>
                <p className="eyebrow mt-4">Chapter {c.number}</p>
                <h2 id={`chapter-${c.slug}`} className="display mt-3 text-big">{c.title}</h2>
                <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <p className="max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">{c.text}</p>
                  <p className="md:hidden"><span className="display text-4xl text-bronze">{c.stat}</span> <span className="eyebrow text-ivory/70">{c.statLabel}</span></p>
                  <Link to={c.to} className="btn-line shrink-0 text-bronzeLight">Explore {c.title} <Icon.arrow width={16} height={16} /></Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      ))}
    </section>
  )
}
