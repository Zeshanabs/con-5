import { useLayoutEffect, useRef } from 'react'
import timeline from '../data/timeline.json'
import site from '../data/site.json'
import usePageFx from '../hooks/usePageFx'
import useMeta from '../lib/useMeta'
import FillWord from '../components/FillWord'
import CtaSection from '../components/CtaSection'
import { gsap, prefersReducedMotion } from '../lib/motion'

// ABOUT: company story as a scroll timeline. Milestones: src/data/timeline.json. Values: edit VALUES below.
const VALUES = [
  { title: 'Care', text: 'Land is bought only after full due diligence on title, access and potential.' },
  { title: 'Discipline', text: 'Drawings, budgets and schedules are agreed up front — and kept.' },
  { title: 'Permanence', text: 'We specify materials and details for decades of use, not for the brochure.' },
]

export default function About() {
  const ref = useRef(null)
  const line = useRef(null)
  useMeta('About', "The story of Kharal's Ventures — from a single plot in Islamabad to homes, towers and public works.")
  usePageFx(ref)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion()
      if (!reduced) {
        gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 60%', end: 'bottom 60%', scrub: true } })
      } else gsap.set(line.current, { scaleY: 1 })
      gsap.utils.toArray('.tl-item').forEach((item) => {
        gsap.to(item.querySelector('.tl-dot'), { backgroundColor: '#AA784E', scale: 1.4, duration: 0.4, scrollTrigger: { trigger: item, start: 'top 60%', toggleActions: 'play none none reverse' } })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      <section className="relative overflow-hidden pb-20 pt-36 md:pb-32 md:pt-48">
        <div className="container-x relative z-[1]">
          <p className="eyebrow mb-6" data-fade>About Kharal's Ventures</p>
          <h1 className="display text-huge" data-lines>
            <span className="line-mask"><span className="line-inner">Rooted in</span></span>
            <span className="line-mask"><span className="line-inner"><FillWord>Islamabad</FillWord><span className="text-bronze">.</span></span></span>
          </h1>
          <div className="mt-14 grid gap-10 md:grid-cols-12">
            <p className="text-2xl font-light leading-snug md:col-span-7 md:text-3xl" data-split>{site.manifesto}</p>
            <p className="text-base leading-relaxed text-ivory/65 md:col-span-4 md:col-start-9" data-split>
              Kharal's Ventures (SMC-Private) Limited is an Islamabad company working across three disciplines — real estate, construction and government contracting — with offices in J Block, Gulberg Residencia and DHA-2.
            </p>
          </div>
        </div>
      </section>

      <section className="relative h-[70svh] overflow-hidden md:h-[90svh]" aria-hidden="true">
        <div className="absolute inset-[-12%]" data-parallax="0.3">
          <img src={timeline[timeline.length - 1].image} alt="" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
      </section>

      <section className="container-x py-24 md:py-40" aria-labelledby="story-title">
        <h2 id="story-title" className="display mb-20 text-big md:mb-32" data-lines>
          <span className="line-mask"><span className="line-inner">Our <FillWord bronze>story</FillWord></span></span>
        </h2>
        <ol className="tl relative">
          <span className="absolute bottom-0 left-[11px] top-0 w-px bg-ivory/10 md:left-1/2" aria-hidden="true" />
          <span ref={line} className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-bronze md:left-1/2" aria-hidden="true" />
          {timeline.map((t, i) => (
            <li key={t.year} className={`tl-item relative grid gap-8 pb-24 pl-12 md:grid-cols-2 md:gap-20 md:pb-36 md:pl-0`}>
              <span className="tl-dot absolute left-[5px] top-3 h-[13px] w-[13px] rounded-full border border-bronze bg-ink md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
              <div className={`${i % 2 ? 'md:order-2 md:pl-4' : 'md:pr-4 md:text-right'}`}>
                <p className="display text-[4.5rem] leading-none md:text-[8rem]"><FillWord>{t.year}</FillWord></p>
                <h3 className="mt-4 font-serif text-2xl font-bold text-bronzeLight md:text-3xl" data-split>{t.title}</h3>
                <p className={`mt-4 max-w-md text-base leading-relaxed text-ivory/70 ${i % 2 ? '' : 'md:ml-auto'}`} data-fade>{t.text}</p>
              </div>
              <figure className={`frame aspect-[4/3] ${i % 2 ? 'md:order-1' : ''}`} data-img>
                <img src={t.image} alt={`${t.year} — ${t.title}`} loading="lazy" />
              </figure>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-ivory/10 py-24 md:py-36" aria-labelledby="values-title">
        <div className="container-x">
          <h2 id="values-title" className="eyebrow mb-14">What we stand for</h2>
          <ul className="grid gap-px bg-ivory/10 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <li key={v.title} className="bg-ink p-8 md:p-12" data-fade={i * 0.1}>
                <span className="text-xs tracking-[0.2em] text-bronze">0{i + 1}</span>
                <h3 className="display mt-6 text-4xl md:text-5xl">{v.title}</h3>
                <p className="mt-5 text-ivory/65">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaSection />
    </div>
  )
}
