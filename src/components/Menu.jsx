import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import site from '../data/site.json'
import { Icon } from './Icons'
import { gsap, isFinePointer, prefersReducedMotion, stopScroll } from '../lib/motion'

// Full-screen navy menu. Huge links with a cursor-following image preview (images: src/data/site.json -> nav[].image).
// Traps focus while open and closes on Escape.
export default function Menu({ open, onClose }) {
  const root = useRef(null)
  const preview = useRef(null)
  const [img, setImg] = useState(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const el = root.current
    const reduced = prefersReducedMotion()
    if (open) {
      setMounted(true)
      stopScroll(true)
      gsap.set(el, { visibility: 'visible' })
      const tl = gsap.timeline()
      tl.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: reduced ? 0.01 : 0.9, ease: 'expo.inOut' })
      if (!reduced) {
        tl.fromTo(el.querySelectorAll('.menu-link-inner'), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.05, ease: 'expo.out' }, '-=0.35')
          .fromTo(el.querySelectorAll('.menu-fade'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05 }, '<0.2')
      }
      requestAnimationFrame(() => el.querySelector('a')?.focus())
      return () => tl.kill()
    } else if (mounted) {
      stopScroll(false)
      gsap.to(el, { clipPath: 'inset(0 0 100% 0)', duration: reduced ? 0.01 : 0.7, ease: 'expo.inOut', onComplete: () => gsap.set(el, { visibility: 'hidden' }) })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Focus trap + Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      if (e.key !== 'Tab') return
      const toggle = document.querySelector('[aria-controls="site-menu"]')
      const items = [toggle, ...root.current.querySelectorAll('a[href], button')].filter(Boolean)
      const first = items[0], last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      else if (!items.includes(document.activeElement)) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  // Cursor-following preview image
  useEffect(() => {
    if (!isFinePointer()) return
    const el = preview.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3' })
    const move = (e) => { xTo(e.clientX); yTo(e.clientY) }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div
      id="site-menu" ref={root}
      className="fixed inset-0 z-[80] overflow-y-auto bg-navy"
      style={{ visibility: 'hidden', clipPath: 'inset(0 0 100% 0)' }}
      role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}
      data-lenis-prevent
    >
      <div
        ref={preview} aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-0 hidden h-[320px] w-[260px] -translate-x-1/2 -translate-y-1/2 overflow-hidden transition-opacity duration-300 md:block ${img ? 'opacity-100' : 'opacity-0'}`}
      >
        {site.nav.map((n) => (
          <img key={n.to} src={n.image} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ${img === n.image ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`} />
        ))}
      </div>
      <div className="container-x relative z-[1] flex min-h-full flex-col justify-between pb-10 pt-28 md:pt-32">
        <nav aria-label="Main">
          <ul className="flex flex-col">
            {site.nav.map((n, i) => (
              <li key={n.to} className="overflow-hidden">
                <NavLink
                  to={n.to} end={n.to === '/'} tabIndex={open ? 0 : -1}
                  onClick={onClose}
                  onMouseEnter={() => setImg(n.image)} onMouseLeave={() => setImg(null)}
                  onFocus={() => setImg(null)}
                  className={({ isActive }) => `menu-link group flex items-baseline gap-4 py-1 md:gap-8 ${isActive ? 'text-bronze' : 'text-ivory'}`}
                >
                  <span className="menu-link-inner flex items-baseline gap-4 md:gap-8">
                    <span className="w-8 text-xs font-semibold tracking-[0.2em] text-bronze">0{i + 1}</span>
                    <span className="display text-[clamp(2.3rem,min(8.5vw,9.5vh),6rem)] leading-[1.04] transition-[color,transform] duration-500 group-hover:translate-x-4 group-hover:text-bronzeLight">
                      {n.label}
                    </span>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-12 grid gap-6 border-t border-ivory/10 pt-8 text-sm text-ivory/70 md:grid-cols-3">
          <a className="menu-fade flex items-center gap-3 hover:text-bronze" href={`tel:${site.phoneIntl}`} tabIndex={open ? 0 : -1}><Icon.phone /> {site.phone}</a>
          <a className="menu-fade flex items-center gap-3 hover:text-bronze" href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}><Icon.mail /> {site.email}</a>
          <p className="menu-fade flex items-center gap-3"><Icon.pin /> {site.addresses.join(' · ')}</p>
        </div>
      </div>
    </div>
  )
}
