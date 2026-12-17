// Generic scroll animations for a page/section. Add these attributes in JSX:
//   data-split            -> split-text line reveal (plain-text headings / paragraphs)
//   data-lines            -> reveal children with class .line-inner (hand-built display headings)
//   data-fade             -> fade + rise on enter
//   data-img              -> .frame whose <img> scales 1.2 -> 1 on enter
//   data-parallax="0.15"  -> depth layer (moves slower/faster than scroll)
//   data-fill             -> .fill-word outlined word that fills while scrolling past
// Everything lives inside gsap.context so it is reverted on route change.
import { useLayoutEffect } from 'react'
import SplitType from 'split-type'
import { gsap, prefersReducedMotion, queueRefresh } from '../lib/motion'

export default function usePageFx(scope, deps = []) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const reduced = prefersReducedMotion()
    const splits = []
    let cancelled = false
    const $ = (s) => Array.from(root.querySelectorAll(s))

    const ctx = gsap.context(() => {
      // Split only after web fonts are ready, otherwise lines are measured with the fallback font
      const splitAll = () => $('[data-split]').forEach((el) => {
        if (reduced) {
          gsap.from(el, { autoAlpha: 0, duration: 0.8, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 92%' } })
          return
        }
        const split = new SplitType(el, { types: 'lines', lineClass: 'split-line' })
        splits.push(split)
        split.lines.forEach((line) => {
          const mask = document.createElement('span')
          mask.className = 'line-mask'
          line.parentNode.insertBefore(mask, line)
          mask.appendChild(line)
        })
        gsap.from(split.lines, {
          yPercent: 110, rotate: 2, duration: 1.2, stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      })
      if (!document.fonts || document.fonts.status === 'loaded') splitAll()
      else {
        gsap.set($('[data-split]'), { autoAlpha: 0 })
        document.fonts.ready.then(() => {
          if (cancelled) return
          gsap.set($('[data-split]'), { autoAlpha: 1 })
          ctx.add(splitAll)
          queueRefresh(50)
        })
      }

      $('[data-lines]').forEach((el) => {
        const lines = el.querySelectorAll('.line-inner')
        if (reduced) return gsap.from(lines, { autoAlpha: 0, duration: 0.8, scrollTrigger: { trigger: el, start: 'top 90%' } })
        gsap.from(lines, { yPercent: 110, duration: 1.3, stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 88%' } })
      })

      $('[data-fade]').forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0, y: reduced ? 0 : 40, duration: reduced ? 0.8 : 1.2,
          delay: Number(el.dataset.fade) || 0,
          scrollTrigger: { trigger: el, start: 'top 92%' },
        })
      })

      $('[data-img]').forEach((frame) => {
        const img = frame.querySelector('img')
        if (!img) return
        if (reduced) return gsap.from(img, { autoAlpha: 0, duration: 0.8, scrollTrigger: { trigger: frame, start: 'top 95%' } })
        gsap.fromTo(img, { scale: 1.2 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom 60%', scrub: true },
        })
      })

      if (!reduced) {
        $('[data-parallax]').forEach((el) => {
          const speed = parseFloat(el.dataset.parallax) || 0.15
          gsap.fromTo(el, { yPercent: -speed * 50 }, {
            yPercent: speed * 50, ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      }

      $('[data-fill]').forEach((el) => {
        const fill = el.querySelector('.fill-word__fill')
        if (!fill) return
        if (reduced) return gsap.set(fill, { clipPath: 'inset(0 0% 0 0)' })
        gsap.fromTo(fill, { clipPath: 'inset(0 100% 0 0)' }, {
          clipPath: 'inset(0 0% 0 0)', ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 30%', scrub: true },
        })
      })
    }, root)

    // Refresh trigger positions once images / fonts finish loading so pins don't break
    const imgs = $('img')
    const onLoad = () => queueRefresh(120)
    imgs.forEach((img) => { if (!img.complete) img.addEventListener('load', onLoad, { once: true }) })
    document.fonts?.ready.then(onLoad)
    queueRefresh(50)

    return () => {
      cancelled = true
      imgs.forEach((img) => img.removeEventListener('load', onLoad))
      ctx.revert()
      splits.forEach((s) => s.revert())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
