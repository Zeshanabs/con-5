import { useEffect, useRef, useState } from 'react'
import { gsap, isFinePointer, prefersReducedMotion } from '../lib/motion'

// Bronze cursor. Add data-cursor="scroll|drag|view|play" to any element to change its label.
const LABELS = { scroll: 'Scroll', drag: 'Drag', view: 'View', play: 'Play', open: 'Open' }

export default function Cursor() {
  const ref = useRef(null)
  const [enabled] = useState(() => isFinePointer() && !prefersReducedMotion())
  const [mode, setMode] = useState({ type: '', label: '' })
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    const el = ref.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })
    const move = (e) => { xTo(e.clientX); yTo(e.clientY); setHidden(false) }
    const over = (e) => {
      const t = e.target instanceof Element ? e.target : null
      if (!t) return
      const ctx = t.closest('[data-cursor]')
      if (ctx && LABELS[ctx.dataset.cursor]) return setMode({ type: 'label', label: LABELS[ctx.dataset.cursor] })
      if (t.closest('input, textarea, select')) return setMode({ type: 'hide', label: '' })
      if (t.closest('a, button, [role="button"], label')) return setMode({ type: 'link', label: '' })
      setMode({ type: '', label: '' })
    }
    const leave = () => setHidden(true)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  const cls = mode.type === 'label' ? 'is-label' : mode.type === 'link' ? 'is-link' : ''
  return (
    <div ref={ref} className={`cursor ${cls} ${hidden || mode.type === 'hide' ? 'is-hidden' : ''}`} aria-hidden="true">
      <div className="cursor__dot"><span className="cursor__label">{mode.label}</span></div>
    </div>
  )
}
