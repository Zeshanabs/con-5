import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import site from '../data/site.json'
import { Icon } from './Icons'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { waLink } from '../lib/whatsapp'

// Footer: giant outlined "KHARAL'S" that fills with bronze as you reach the bottom, plus links, contacts and socials.
// Social URLs: src/data/site.json -> socials.
export default function Footer() {
  const root = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const fill = root.current.querySelector('.footer-fill')
      if (prefersReducedMotion()) return gsap.set(fill, { clipPath: 'inset(0% 0 0 0)' })
      gsap.fromTo(fill, { clipPath: 'inset(100% 0 0 0)' }, {
        clipPath: 'inset(0% 0 0 0)', ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom bottom', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const year = new Date().getFullYear()
  return (
    <footer ref={root} className="relative overflow-hidden border-t border-ivory/10 bg-ink pt-20 md:pt-28">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src="/logo/logo-light.svg" alt="Kharal's Ventures" className="h-14 w-auto" width="168" height="56" loading="lazy" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/60">
            Kharal's Ventures (SMC-Private) Limited — real estate, construction and government contracting from Islamabad.
          </p>
          <ul className="mt-8 flex gap-3">
            {site.socials.map((s) => {
              const I = Icon[s.icon]
              return (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-bronze hover:text-bronze">
                    {I && <I width={18} height={18} />}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow mb-5">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">
            {site.nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-ivory/75 transition-colors hover:text-bronze">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <address className="not-italic md:col-span-4">
          <p className="eyebrow mb-5">Contact</p>
          <ul className="space-y-3 text-sm text-ivory/75">
            <li><a className="hover:text-bronze" href={`tel:${site.phoneIntl}`}>{site.phone}</a></li>
            <li><a className="hover:text-bronze" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className="hover:text-bronze" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            {site.addresses.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </address>
      </div>

      <div className="relative mt-16 select-none md:mt-24" aria-hidden="true">
        <p className="display relative whitespace-nowrap text-center text-[16.5vw] leading-[0.8] tracking-[-0.03em]">
          <span className="outline-text-bronze">KHARAL'S</span>
          <span className="footer-fill absolute inset-0 text-bronze" style={{ clipPath: 'inset(100% 0 0 0)' }}>KHARAL'S</span>
        </p>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-ivory/10 py-6 text-[11px] uppercase tracking-[0.2em] text-ivory/45 md:flex-row md:justify-between">
        <p>© {year} Kharal's Ventures (SMC-Private) Limited</p>
        <p>Figures marked * are indicative sample data</p>
      </div>
    </footer>
  )
}
