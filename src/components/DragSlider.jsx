import { useEffect, useRef } from 'react'

// Horizontal gallery: native swipe on touch, click-and-drag with the mouse (cursor shows "DRAG"),
// arrow keys when focused.
export default function DragSlider({ children, className = '', label = 'Gallery' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    let down = false, startX = 0, startLeft = 0, moved = false
    const onDown = (e) => {
      if (e.pointerType !== 'mouse') return
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft
      el.style.scrollSnapType = 'none'
    }
    const onMove = (e) => {
      if (!down) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 4) moved = true
      el.scrollLeft = startLeft - dx
    }
    const onUp = () => { if (!down) return; down = false; el.style.scrollSnapType = '' }
    const onClick = (e) => { if (moved) { e.preventDefault(); e.stopPropagation() } }
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    el.addEventListener('click', onClick, true)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      el.removeEventListener('click', onClick, true)
    }
  }, [])
  const onKey = (e) => {
    if (e.key === 'ArrowRight') ref.current.scrollBy({ left: 400, behavior: 'smooth' })
    if (e.key === 'ArrowLeft') ref.current.scrollBy({ left: -400, behavior: 'smooth' })
  }
  return (
    <div ref={ref} tabIndex={0} role="region" aria-label={`${label} — use arrow keys to scroll`} onKeyDown={onKey}
      data-cursor="drag" data-lenis-prevent-wheel=""
      className={`reel-native select-none scroll-px-5 md:scroll-px-10 lg:scroll-px-14 ${className}`} onDragStart={(e) => e.preventDefault()}>
      {children}
    </div>
  )
}
