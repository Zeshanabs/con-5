import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, flipStore, lenisRef, prefersReducedMotion, queueRefresh, scrollToTop } from './lib/motion'
import { AppContext } from './lib/AppContext'
import Preloader from './components/Preloader'
import Header from './components/Header'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import WhatsAppFloat from './components/WhatsAppFloat'
import ShowreelModal from './components/ShowreelModal'
import Monogram from './components/Monogram'
import OutlineFilters from './components/OutlineFilters'
import Home from './pages/Home'
import Works from './pages/Works'
import Project from './pages/Project'
import About from './pages/About'
import RealEstate from './pages/RealEstate'
import Service from './pages/Service'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [introDone, setIntroDone] = useState(false)
  const [showreel, setShowreel] = useState(false)
  const panel = useRef(null)
  const mainRef = useRef(null)

  // Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync. Off for reduced motion.
  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(raf); lenis.destroy(); lenisRef.current = null }
  }, [])

  // Page transition: bronze panel with the monogram wipes across, the route swaps underneath, then it wipes away.
  useEffect(() => {
    if (location.pathname === displayLocation.pathname) {
      if (location.key !== displayLocation.key) setDisplayLocation(location)
      return
    }
    const el = panel.current
    const swap = () => {
      scrollToTop()
      setDisplayLocation(location)
      setTimeout(() => mainRef.current?.focus({ preventScroll: true }), 60) // move focus for keyboard / screen-reader users
    }

    // Works card -> project: skip the wipe so the image can Flip into the hero
    if (flipStore.state && location.pathname === `/works/${flipStore.slug}`) { swap(); return }
    flipStore.state = null

    if (prefersReducedMotion()) {
      gsap.timeline()
        .to(mainRef.current, { autoAlpha: 0, duration: 0.25 })
        .add(swap)
        .to(mainRef.current, { autoAlpha: 1, duration: 0.35, delay: 0.05 })
      return
    }
    const mono = el.querySelector('.pt-mono')
    gsap.timeline()
      .set(el, { display: 'flex', xPercent: -100 })
      .set(mono, { autoAlpha: 0, scale: 0.8 })
      .to(el, { xPercent: 0, duration: 0.75, ease: 'expo.inOut' })
      .to(mono, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, '-=0.25')
      .add(swap)
      .to(mono, { autoAlpha: 0, scale: 1.1, duration: 0.3, ease: 'power2.in' }, '+=0.25')
      .to(el, { xPercent: 100, duration: 0.75, ease: 'expo.inOut' }, '-=0.1')
      .set(el, { display: 'none' })
      .add(() => queueRefresh(0))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  const openShowreel = useCallback(() => setShowreel(true), [])
  const closeShowreel = useCallback(() => setShowreel(false), [])
  const onIntroDone = useCallback(() => { setIntroDone(true); queueRefresh(0) }, [])
  const ctx = useMemo(() => ({ introDone, openShowreel }), [introDone, openShowreel])

  return (
    <AppContext.Provider value={ctx}>
      <OutlineFilters />
      <a href="#main" className="skip-link">Skip to content</a>
      {!introDone && <Preloader onDone={onIntroDone} />}
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        {/* key forces a clean remount (and GSAP revert) on every route */}
        <Routes location={displayLocation} key={displayLocation.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
          <Route path="/works/:slug" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/real-estate" element={<RealEstate />} />
          <Route path="/construction" element={<Service kind="construction" />} />
          <Route path="/government" element={<Service kind="government" />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
      <Cursor />
      <ShowreelModal open={showreel} onClose={closeShowreel} />
      <div ref={panel} className="fixed inset-0 z-[120] hidden items-center justify-center bg-bronze" aria-hidden="true">
        <Monogram className="pt-mono h-28 w-28 md:h-36 md:w-36" ivory="#F6F1E7" bronze="#051D24" />
      </div>
    </AppContext.Provider>
  )
}
