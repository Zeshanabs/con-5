import { useLayoutEffect, useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import projects from '../data/projects.json'
import usePageFx from '../hooks/usePageFx'
import useMeta from '../lib/useMeta'
import FillWord from '../components/FillWord'
import ProjectCard from '../components/ProjectCard'
import CtaSection from '../components/CtaSection'
import { Icon } from '../components/Icons'
import { Flip, gsap, isFinePointer, prefersReducedMotion, queueRefresh } from '../lib/motion'

// WORKS INDEX: grid/list toggle + filter. Projects: src/data/projects.json
const FILTERS = ['All', 'Real Estate', 'Construction', 'Government']

export default function Works() {
  const ref = useRef(null)
  const listRef = useRef(null)
  const flipState = useRef(null)
  const preview = useRef(null)
  const [filter, setFilter] = useState('All')
  const [view, setView] = useState('grid')
  const [hoverImg, setHoverImg] = useState(null)
  useMeta('Works', "Selected works by Kharal's Ventures — villas, towers, roads and public buildings across Islamabad.")
  usePageFx(ref)

  const shown = projects.filter((p) => filter === 'All' || p.category === filter)

  // Record positions before a change, then animate with GSAP Flip after React re-renders
  const change = (fn) => {
    if (!prefersReducedMotion() && listRef.current) flipState.current = Flip.getState(listRef.current.querySelectorAll('.work-item'))
    fn()
  }
  useLayoutEffect(() => {
    if (!flipState.current) return
    Flip.from(flipState.current, {
      duration: 0.8, ease: 'expo.inOut', absolute: true, nested: true, scale: false,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7, delay: 0.2 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.3 }),
      onComplete: () => queueRefresh(0),
    })
    flipState.current = null
  }, [filter, view])

  useEffect(() => {
    if (!isFinePointer()) return
    const el = preview.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
    const move = (e) => { xTo(e.clientX); yTo(e.clientY) }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div ref={ref}>
      <section className="container-x pb-14 pt-36 md:pb-20 md:pt-48">
        <p className="eyebrow mb-6" data-fade>Portfolio — {projects.length} projects</p>
        <h1 className="display text-mega" data-lines>
          <span className="line-mask"><span className="line-inner">All</span></span>
          <span className="line-mask"><span className="line-inner"><FillWord>Works</FillWord><span className="text-bronze">.</span></span></span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-ivory/70 md:text-lg" data-split>
          Homes, towers, roads and public buildings — each one planned carefully, built with discipline and handed over with pride.
        </p>
      </section>

      <section className="container-x pb-28" aria-label="Project list">
        <div className="sticky top-[72px] z-20 -mx-5 mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-ivory/10 bg-ink/85 px-5 py-4 backdrop-blur md:top-[88px] md:mx-0 md:px-0">
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter by category">
            {FILTERS.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => change(() => setFilter(f))}
                className={`shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${filter === f ? 'border-bronze bg-bronze text-ivory' : 'border-ivory/20 text-ivory/70 hover:border-bronze hover:text-ivory'}`}>
                {f}
                <span className="ml-2 opacity-60">{f === 'All' ? projects.length : projects.filter((p) => p.category === f).length}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-1" role="group" aria-label="Layout">
            {[['grid', Icon.grid], ['list', Icon.list]].map(([v, I]) => (
              <button key={v} type="button" aria-pressed={view === v} aria-label={`${v} view`} onClick={() => change(() => setView(v))}
                className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${view === v ? 'border-bronze text-bronze' : 'border-transparent text-ivory/60 hover:text-ivory'}`}>
                <I width={18} height={18} />
              </button>
            ))}
          </div>
        </div>

        <div ref={listRef} className={view === 'grid' ? 'grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3' : 'flex flex-col border-t border-ivory/10'}>
          {shown.map((p, i) =>
            view === 'grid' ? (
              <div key={p.slug} className="work-item" data-flip-id={p.slug}>
                <ProjectCard project={p} index={i} headingLevel={2} imgClass={i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[4/3]'} />
              </div>
            ) : (
              <div key={p.slug} className="work-item border-b border-ivory/10" data-flip-id={p.slug}>
                <Link
                  to={`/works/${p.slug}`}
                  onMouseEnter={() => setHoverImg(p.cover)} onMouseLeave={() => setHoverImg(null)}
                  data-cursor="view"
                  className="group grid grid-cols-12 items-center gap-4 py-7 transition-colors md:py-9"
                >
                  <span className="col-span-2 text-xs tracking-[0.2em] text-ivory/40 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="col-span-10 font-serif text-2xl font-bold text-ivory transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-bronzeLight md:col-span-5 md:text-4xl">{p.title}</h2>
                  <span className="col-span-6 col-start-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-bronze md:col-span-3 md:col-start-auto">{p.location} · {p.tag}</span>
                  <span className="col-span-3 text-xs text-ivory/50 md:col-span-2">{p.category}</span>
                  <span className="col-span-1 text-right text-xs text-ivory/50">{p.year}</span>
                </Link>
              </div>
            )
          )}
        </div>
        {shown.length === 0 && <p className="py-20 text-center text-ivory/60">No projects in this category yet.</p>}
      </section>

      <div ref={preview} aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden h-[300px] w-[240px] -translate-x-1/2 -translate-y-1/2 overflow-hidden transition-opacity duration-300 md:block ${view === 'list' && hoverImg ? 'opacity-100' : 'opacity-0'}`}>
        {hoverImg && <img src={hoverImg} alt="" className="h-full w-full object-cover" />}
      </div>

      <CtaSection />
    </div>
  )
}
