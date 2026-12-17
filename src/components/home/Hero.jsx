import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import site from '../../data/site.json'
import { useApp } from '../../lib/AppContext'
import Magnetic from '../Magnetic'
import { Icon } from '../Icons'
import { gsap, fullMotion, prefersReducedMotion } from '../../lib/motion'

const TowerScene = lazy(() => import('../../three/TowerScene.jsx'))

// HERO — change the eyebrow, headline and intro text below. Poster image: src/data/site.json -> heroPoster.
export default function Hero() {
  const root = useRef(null)
  const { introDone, openShowreel } = useApp()
  const [use3D, setUse3D] = useState(false)
  const [visible, setVisible] = useState(true)

  // Load the 3D tower only on desktop with motion allowed, after first paint.
  useEffect(() => {
    if (!fullMotion() || window.innerWidth < 1024) return
    const id = (window.requestIdleCallback || setTimeout)(() => setUse3D(true), { timeout: 1200 })
    return () => (window.cancelIdleCallback || clearTimeout)(id)
  }, [])

  // Pause the WebGL loop when the hero is off-screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  // Intro (after the preloader curtain) + scroll parallax depth layers
  useLayoutEffect(() => {
    if (!introDone) return
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.from('.hero-fade, .line-inner', { autoAlpha: 0, duration: 0.8, stagger: 0.05 })
        return
      }
      gsap.timeline()
        .from('.hero-title .line-inner', { yPercent: 115, duration: 1.6, stagger: 0.12, ease: 'expo.out' })
        .from('.hero-tower', { autoAlpha: 0, scale: 1.08, duration: 2.2, ease: 'power2.out' }, 0)
        .from('.hero-fade', { autoAlpha: 0, y: 30, duration: 1.1, stagger: 0.08 }, 0.4)

      if (fullMotion()) {
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('.hero-tower', { yPercent: 18, ease: 'none', scrollTrigger: st })   // tower moves slower than the text
        gsap.to('.hero-title', { yPercent: -35, ease: 'none', scrollTrigger: st })
        gsap.to('.hero-bottom', { yPercent: -60, autoAlpha: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } })
      }
    }, root)
    return () => ctx.revert()
  }, [introDone])

  return (
    <section ref={root} className="grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pb-8 pt-28 md:pb-12" data-cursor="scroll" aria-labelledby="hero-title">
      {/* Tower: poster always present (instant paint), 3D canvas fades over it on desktop */}
      <div className="hero-tower pointer-events-none absolute inset-y-0 right-0 w-full md:w-[62%] lg:w-[52%]" aria-hidden="true">
        <img src={site.heroPoster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50 md:opacity-40" fetchpriority="high" />
        {use3D && (
          <Suspense fallback={null}>
            <div className="absolute inset-0 bg-ink/70" />
            <div className="absolute inset-0"><TowerScene active={visible} /></div>
          </Suspense>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>

      <div className="container-x relative z-[2]">
        <p className="hero-fade eyebrow mb-6 md:mb-10">Kharal's Ventures — Est. Islamabad</p>
        <h1 id="hero-title" className="hero-title display text-mega">
          <span className="line-mask"><span className="line-inner">Building</span></span>
          <span className="line-mask"><span className="line-inner"><span className="outline-text">Legacies</span><span className="text-bronze">.</span></span></span>
        </h1>

        <div className="hero-bottom mt-10 flex flex-col gap-8 md:mt-16 md:flex-row md:items-end md:justify-between">
          <p className="hero-fade max-w-md text-base leading-relaxed text-ivory/75 md:text-lg">
            Real estate, construction and public works — told through the places we create. <span className="text-ivory">Scroll to step inside.</span>
          </p>
          <div className="hero-fade">
            <Magnetic>
              <button type="button" onClick={openShowreel} data-cursor="play"
                className="group relative grid h-32 w-32 place-items-center rounded-full border border-ivory/30 text-center transition-colors duration-500 hover:border-bronze md:h-40 md:w-40">
                <span className="pointer-events-none flex flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em]">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-bronze text-ivory transition-transform duration-500 group-hover:scale-110"><Icon.play width={16} height={16} /></span>
                  Play<br />showreel
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
