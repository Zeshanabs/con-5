import { useRef, useState } from 'react'
import listings from '../data/listings.json'
import projects from '../data/projects.json'
import chapters from '../data/chapters.json'
import usePageFx from '../hooks/usePageFx'
import useMeta from '../lib/useMeta'
import FillWord from '../components/FillWord'
import ProjectCard from '../components/ProjectCard'
import CtaSection from '../components/CtaSection'
import { Icon } from '../components/Icons'
import { waLink } from '../lib/whatsapp'

// REAL ESTATE: listings with the same motion language. Listings: src/data/listings.json (sample data).
export default function RealEstate() {
  const ref = useRef(null)
  const types = ['All', ...new Set(listings.filter((l) => l.type).map((l) => l.type))]
  const [type, setType] = useState('All')
  useMeta('Real Estate', "Villas, homes, plots and apartments in DHA-2 and Gulberg Residencia, Islamabad — curated by Kharal's Ventures.")
  usePageFx(ref, [type])
  const shown = listings.filter((l) => type === 'All' || l.type === type)
  const hero = chapters[0]

  return (
    <div ref={ref}>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-36 md:pb-24">
        <div className="absolute inset-[-10%_0]" data-parallax="0.25">
          <img src={hero.image} alt="" className="h-full w-full object-cover opacity-60" fetchpriority="high" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/40" />
        <div className="container-x relative">
          <p className="eyebrow mb-6" data-fade>Chapter 01 — Real Estate</p>
          <h1 className="display text-huge" data-lines>
            <span className="line-mask"><span className="line-inner">Land,</span></span>
            <span className="line-mask"><span className="line-inner"><FillWord>chosen</FillWord> well<span className="text-bronze">.</span></span></span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg" data-split>{hero.text}</p>
        </div>
      </section>

      <section className="container-x py-24 md:py-36" aria-labelledby="listings-title">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 id="listings-title" className="display text-big" data-lines>
            <span className="line-mask"><span className="line-inner">Current</span></span>
            <span className="line-mask"><span className="line-inner outline-text">listings</span></span>
          </h2>
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter listings by type">
            {types.map((t) => (
              <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${type === t ? 'border-bronze bg-bronze' : 'border-ivory/20 text-ivory/70 hover:border-bronze'}`}>{t}</button>
            ))}
          </div>
        </div>
        <p className="mb-10 text-xs uppercase tracking-[0.2em] text-ivory/40">Sample listings — prices on request</p>
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((l) => (
            <li key={l.id} className="group" data-fade>
              <article>
                <div className="frame aspect-[4/3]" data-img>
                  <img src={l.image} alt={`${l.title}, ${l.location}`} loading="lazy" className="transition-[filter] duration-700 group-hover:brightness-110" />
                  <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-bronzeLight backdrop-blur">{l.status}</span>
                </div>
                <h3 className="mt-6 font-serif text-2xl font-bold">{l.title}</h3>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-bronze">{l.location}</p>
                <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-ivory/10 pt-4 text-sm text-ivory/70">
                  <div className="flex gap-2"><dt className="text-ivory/40">Size</dt><dd>{l.size}</dd></div>
                  {l.beds > 0 && <div className="flex gap-2"><dt className="text-ivory/40">Beds</dt><dd>{l.beds}</dd></div>}
                  {l.baths > 0 && <div className="flex gap-2"><dt className="text-ivory/40">Baths</dt><dd>{l.baths}</dd></div>}
                  <div className="flex gap-2"><dt className="text-ivory/40">Price</dt><dd>{l.price}</dd></div>
                </dl>
                <a href={waLink(`Hello, I'm interested in listing ${l.id.toUpperCase()}: ${l.title} (${l.location}).`)} target="_blank" rel="noopener noreferrer" className="btn-line mt-6 text-bronzeLight">
                  <Icon.whatsapp width={16} height={16} /> Enquire
                </a>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-ivory/10 py-24 md:py-36" aria-labelledby="re-works">
        <div className="container-x">
          <h2 id="re-works" className="display mb-14 text-big" data-split>Delivered homes</h2>
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {projects.filter((p) => p.category === 'Real Estate').map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
          </div>
        </div>
      </section>
      <CtaSection />
    </div>
  )
}
