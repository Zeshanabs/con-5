import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import site from '../data/site.json'
import Menu from './Menu'

// Minimal header: logo left; "LET'S TALK — phone" + MENU toggle right; bronze scroll-progress line underneath.
// Logo file: public/logo/logo-light.svg (swap the file, keep the name). Height is fixed, width auto, so it never stretches.
export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const bar = useRef(null)
  const toggle = useRef(null)
  const location = useLocation()

  useEffect(() => { setOpen(false) }, [location.pathname])

  useEffect(() => {
    let last = window.scrollY
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
      setScrolled(y > 40)
      setHidden(y > 300 && y > last + 2)
      if (Math.abs(y - last) > 2) last = y
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[90] transition-[transform,background-color] duration-500 ${hidden && !open ? '-translate-y-full' : ''} ${scrolled && !open ? 'bg-ink/70 backdrop-blur-md' : ''}`}
      >
        <div className="container-x flex h-[72px] items-center justify-between md:h-[88px]">
          <Link to="/" className="relative z-[2] block" aria-label="Kharal's Ventures — home">
            <img src="/logo/logo-light.svg" alt="Kharal's Ventures" className="h-11 w-auto md:h-14" width="168" height="56" />
          </Link>
          <div className="relative z-[2] flex items-center gap-6 md:gap-10">
            <a href={`tel:${site.phoneIntl}`} className="hidden text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze transition-colors hover:text-bronzeLight lg:inline-flex">
              Let's talk — {site.phone}
            </a>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group flex items-center gap-3 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-ivory"
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span className="relative block h-3 w-8" aria-hidden="true">
                <span className={`absolute left-0 top-[3px] h-[2px] w-full bg-ivory transition-transform duration-500 ${open ? 'translate-y-[2px] rotate-45' : 'group-hover:scale-x-75'}`} style={{ transformOrigin: 'center' }} />
                <span className={`absolute left-0 top-[9px] h-[2px] w-full bg-bronze transition-transform duration-500 ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-ivory/10">
          <div ref={bar} className="h-full origin-left bg-bronze" style={{ transform: 'scaleX(0)' }} />
        </div>
      </header>
      <Menu open={open} onClose={() => { setOpen(false); toggle.current?.focus() }} />
    </>
  )
}
