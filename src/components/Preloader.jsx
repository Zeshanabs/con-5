import { useLayoutEffect, useRef } from 'react'
import Monogram from './Monogram'
import { gsap, prefersReducedMotion, stopScroll } from '../lib/motion'

// Preloader: bronze 0 -> 100% counter, KV monogram drawn line by line, then a split curtain reveals the page.
export default function Preloader({ onDone }) {
  const root = useRef(null)
  const count = useRef(null)

  useLayoutEffect(() => {
    const el = root.current
    stopScroll(true)
    const reduced = prefersReducedMotion()
    const finish = () => { stopScroll(false); onDone() }
    const ctx = gsap.context(() => {
      const paths = Array.from(el.querySelectorAll('.mono-path'))
      paths.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 500
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
      })
      const counter = { v: 0 }
      if (reduced) {
        gsap.set(paths, { strokeDashoffset: 0 })
        gsap.timeline({ onComplete: finish })
          .to(counter, { v: 100, duration: 0.6, ease: 'none', onUpdate: () => { count.current.textContent = Math.round(counter.v) } })
          .to(el, { autoAlpha: 0, duration: 0.5 })
        return
      }
      const tl = gsap.timeline({ onComplete: finish })
      tl.to(counter, {
        v: 100, duration: 2.4, ease: 'power2.inOut',
        onUpdate: () => { count.current.textContent = Math.round(counter.v) },
      }, 0)
        .to(paths, { strokeDashoffset: 0, duration: 0.9, stagger: 0.42, ease: 'power2.inOut' }, 0.1)
        .to('.pre-bar', { scaleX: 1, duration: 2.4, ease: 'power2.inOut' }, 0)
        .to('.pre-ui', { autoAlpha: 0, y: -20, duration: 0.5, ease: 'power2.in' }, '+=0.15')
        .to('.pre-top', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '<0.2')
        .to('.pre-bottom', { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, '<')
        .set(el, { display: 'none' })
    }, el)
    return () => { ctx.revert(); stopScroll(false) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={root} className="fixed inset-0 z-[200]" role="status" aria-label="Loading Kharal's Ventures">
      <div className="pre-top absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div className="pre-bottom absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div className="pre-ui absolute inset-0 flex flex-col items-center justify-center">
        <Monogram className="h-24 w-24 md:h-32 md:w-32" />
        <div className="mt-10 h-px w-40 bg-ivory/10">
          <div className="pre-bar h-full origin-left scale-x-0 bg-bronze" />
        </div>
      </div>
      <div className="pre-ui absolute bottom-6 left-5 right-5 flex items-end justify-between md:bottom-10 md:left-14 md:right-14">
        <p className="eyebrow text-ivory/60">Kharal's Ventures — Islamabad</p>
        <p className="display text-6xl leading-none text-bronze md:text-[9rem]" aria-live="off">
          <span ref={count}>0</span><span className="text-3xl md:text-6xl">%</span>
        </p>
      </div>
    </div>
  )
}
