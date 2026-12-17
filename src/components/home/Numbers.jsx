import { useLayoutEffect, useRef } from 'react'
import stats from '../../data/stats.json'
import { gsap, prefersReducedMotion } from '../../lib/motion'

// NUMBERS: huge counters that animate in sequence. Values: src/data/stats.json (* = sample figures).
const fmt = (v, d = 0) => v.toFixed(d)

export default function Numbers() {
  const root = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const nums = gsap.utils.toArray('.stat-num')
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 65%', once: true } })
      nums.forEach((el, i) => {
        const s = stats[i]
        const o = { v: 0 }
        if (reduced) { el.textContent = fmt(s.value, s.decimals); return }
        tl.from(el.closest('.stat'), { autoAlpha: 0, y: 60, duration: 0.9 }, i * 0.25)
          .to(o, { v: s.value, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v, s.decimals) } }, i * 0.25)
          .fromTo(el.closest('.stat').querySelector('.stat-line'), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'expo.out' }, i * 0.25)
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative bg-ink py-28 md:py-40" aria-labelledby="numbers-title">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-6 md:mb-24 md:flex-row md:items-end">
          <h2 id="numbers-title" className="display text-big" data-lines>
            <span className="line-mask"><span className="line-inner">By the</span></span>
            <span className="line-mask"><span className="line-inner outline-text">numbers</span></span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-ivory/60" data-fade>Fifteen years of land, steel and concrete — measured honestly. <span className="text-bronze">*Indicative sample figures.</span></p>
        </div>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="stat">
              <p className="display whitespace-nowrap text-[clamp(4rem,9vw,7.5rem)] leading-none tabular-nums xl:text-[clamp(4rem,6.4vw,8rem)]">
                <span className="stat-num">0</span><span className="text-bronze">{s.suffix}</span>
              </p>
              <div className="stat-line mt-6 h-px origin-left bg-bronze" />
              <p className="eyebrow mt-4 text-ivory/70">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
