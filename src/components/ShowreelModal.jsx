import { useEffect, useRef } from 'react'
import site from '../data/site.json'
import { Icon } from './Icons'
import { gsap, prefersReducedMotion, stopScroll } from '../lib/motion'

// Full-screen showreel. The video/iframe is only mounted while open (lazy).
// Change the video in src/data/site.json -> "showreelUrl" ("showreelType": "youtube" or "video" for an .mp4).
export default function ShowreelModal({ open, onClose }) {
  const ref = useRef(null)
  const closeBtn = useRef(null)

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    stopScroll(true)
    gsap.fromTo(ref.current, { clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: prefersReducedMotion() ? 0.01 : 0.9, ease: 'expo.inOut' })
    closeBtn.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') { e.preventDefault(); closeBtn.current?.focus() } // only one focusable control
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); stopScroll(false); prev?.focus?.() }
  }, [open, onClose])

  if (!open) return null
  return (
    <div ref={ref} className="fixed inset-0 z-[150] flex items-center justify-center bg-ink/95 p-4 md:p-12" role="dialog" aria-modal="true" aria-label="Showreel video">
      <button ref={closeBtn} onClick={onClose} className="absolute right-5 top-5 z-10 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-ivory md:right-10 md:top-8">
        Close <span className="grid h-12 w-12 place-items-center rounded-full border border-bronze text-bronze"><Icon.close /></span>
      </button>
      <div className="relative aspect-video w-full max-w-6xl bg-black">
        {site.showreelType === 'youtube' ? (
          <iframe className="absolute inset-0 h-full w-full" src={site.showreelUrl} title="Kharal's Ventures showreel" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <video className="absolute inset-0 h-full w-full" src={site.showreelUrl} controls autoPlay playsInline />
        )}
      </div>
    </div>
  )
}
