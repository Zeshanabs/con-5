import { useLayoutEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import projects from '../data/projects.json'
import usePageFx from '../hooks/usePageFx'
import useMeta from '../lib/useMeta'
import DragSlider from '../components/DragSlider'
import { captureFlip } from '../components/ProjectCard'
import { Icon } from '../components/Icons'
import { Flip, gsap, flipStore, prefersReducedMotion, queueRefresh, fullMotion } from '../lib/motion'
import { waLink } from '../lib/whatsapp'
import NotFound from './NotFound'

// PROJECT DETAIL: full-bleed hero (Flip target), specs, draggable gallery, next-project transition.
export default function Project() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const ref = useRef(null)
  const heroImg = useRef(null)
  useMeta(p ? p.title : 'Project not found', p ? `${p.title} — ${p.location}. ${p.summary}` : undefined)
  usePageFx(ref, [slug])

  useLayoutEffect(() => {
    if (!p) return
    const ctx = gsap.context(() => {
      const flipped = flipStore.state && flipStore.slug === slug && !prefersReducedMotion()
      const tl = gsap.timeline({ delay: flipped ? 0.5 : 0.1 })
      if (flipped) {
        Flip.from(flipStore.state, { targets: heroImg.current, duration: 1.3, ease: 'expo.inOut', absolute: true, onComplete: () => queueRefresh(0) })
      } else if (!prefersReducedMotion()) {
        gsap.fromTo(heroImg.current, { scale: 1.25 }, { scale: 1, duration: 2, ease: 'expo.out' })
      }
      tl.from('.ph-line', { yPercent: 115, duration: 1.3, stagger: 0.1, ease: 'expo.out' })
        .from('.ph-fade', { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.08 }, '-=0.9')
      if (fullMotion()) {
        gsap.to('.ph-wrap', { yPercent: 20, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.ph', start: 'top top', end: 'bottom top', scrub: true } })
      }
    }, ref)
    flipStore.state = null
    return () => ctx.revert()
  }, [slug, p])

  if (!p) return <NotFound />

  return (
    <div ref={ref}>
      <section className="ph relative flex h-[100svh] min-h-[560px] items-end overflow-hidden" aria-labelledby="project-title">
        <div className="ph-wrap absolute inset-0">
          <img ref={heroImg} src={p.cover} alt={`${p.title}, ${p.location}`} data-flip-id={`project-${p.slug}`} className="h-full w-full object-cover" fetchpriority="high" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        <div className="container-x relative pb-12 md:pb-20">
          <p className="ph-fade eyebrow mb-5">{p.category} · {p.location} · {p.year}</p>
          <h1 id="project-title" className="font-serif text-[2.9rem] font-bold leading-[0.95] md:text-[6rem] lg:text-[8rem]">
            {p.title.split(' ').map((w, i) => (
              <span key={i} className="line-mask mr-[0.25em] inline-block"><span className="ph-line inline-block">{w}</span></span>
            ))}
          </h1>
          <div className="ph-fade mt-8 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-ivory/70">
            <Link to="/works" className="btn-line"><Icon.arrow width={14} height={14} className="rotate-180" /> All works</Link>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-14 py-24 md:grid-cols-12 md:py-36" aria-label="Project overview">
        <div className="md:col-span-7">
          <p className="eyebrow mb-6" data-fade>Overview</p>
          <p className="text-2xl font-light leading-snug text-ivory md:text-4xl" data-split>{p.summary}</p>
          <a href={waLink(`Hello, I'm interested in ${p.title} (${p.location}).`)} target="_blank" rel="noopener noreferrer" className="btn-line mt-10 text-bronzeLight" data-fade>
            <Icon.whatsapp width={16} height={16} /> Enquire about this project
          </a>
        </div>
        <dl className="grid grid-cols-2 gap-px self-start overflow-hidden border border-ivory/10 bg-ivory/10 md:col-span-5" data-fade>
          {p.specs.map((s) => (
            <div key={s.label} className="bg-ink p-6">
              <dt className="eyebrow text-ivory/50">{s.label}</dt>
              <dd className="mt-3 break-words text-lg font-bold uppercase leading-tight tracking-wide md:text-xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pb-24 md:pb-36" aria-labelledby="gallery-title">
        <div className="container-x mb-10 flex items-end justify-between">
          <h2 id="gallery-title" className="display text-big" data-split>Gallery</h2>
          <p className="eyebrow text-ivory/50" data-fade>Drag to explore</p>
        </div>
        <DragSlider className="flex gap-6 px-5 md:gap-10 md:px-10 lg:px-14" label={`${p.title} gallery`}>
          {p.gallery.map((src, i) => (
            <figure key={src} className="frame h-[60vw] w-[82vw] shrink-0 md:h-[520px] md:w-[720px]" data-img>
              <img src={src} alt={`${p.title} — gallery image ${i + 1}`} loading="lazy" draggable="false" />
            </figure>
          ))}
          <div className="w-1 shrink-0" aria-hidden="true" />
        </DragSlider>
      </section>

      {/* NEXT PROJECT — the cover Flips into the next project's hero */}
      <section aria-label="Next project">
        <Link to={`/works/${next.slug}`} onClick={(e) => captureFlip(e, next.slug)} data-cursor="view" className="group relative block h-[80svh] overflow-hidden">
          <img src={next.cover} alt={`${next.title}, ${next.location}`} data-flip-id={`project-${next.slug}`} loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-105" />
          <span className="absolute inset-0 bg-ink/60 transition-colors duration-700 group-hover:bg-ink/40" />
          <span className="container-x relative flex h-full flex-col items-start justify-center">
            <span className="eyebrow mb-6">Next project</span>
            <span className="font-serif text-[2.6rem] font-bold leading-none md:text-[6rem]">{next.title}</span>
            <span className="mt-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-bronzeLight">{next.location} · {next.tag}</span>
            <span className="mt-10 grid h-16 w-16 place-items-center rounded-full border border-ivory/40 transition-colors group-hover:border-bronze group-hover:bg-bronze"><Icon.arrow /></span>
          </span>
        </Link>
      </section>
    </div>
  )
}
