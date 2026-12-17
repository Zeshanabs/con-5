import { useRef } from 'react'
import services from '../data/services.json'
import projects from '../data/projects.json'
import usePageFx from '../hooks/usePageFx'
import useMeta from '../lib/useMeta'
import FillWord from '../components/FillWord'
import ProjectCard from '../components/ProjectCard'
import CtaSection from '../components/CtaSection'

// CONSTRUCTION + GOVERNMENT PROJECTS pages share this template. Content: src/data/services.json
export default function Service({ kind }) {
  const ref = useRef(null)
  const s = services[kind]
  useMeta(kind === 'government' ? 'Government Projects' : 'Construction', s.intro)
  usePageFx(ref)
  const related = projects.filter((p) => p.category === s.category)

  return (
    <div ref={ref}>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-36 md:pb-24">
        <div className="absolute inset-[-10%_0]" data-parallax="0.25">
          <img src={s.image} alt="" className="h-full w-full object-cover opacity-55" fetchpriority="high" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/40" />
        <div className="container-x relative">
          <p className="eyebrow mb-6" data-fade>{s.eyebrow}</p>
          <h1 className="display text-huge" data-lines>
            <span className="line-mask"><span className="line-inner">{s.titleSolid}</span></span>
            <span className="line-mask"><span className="line-inner"><FillWord>{s.titleOutline}</FillWord><span className="text-bronze">.</span></span></span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ivory/75 md:text-lg" data-split>{s.intro}</p>
        </div>
      </section>

      <section className="container-x py-24 md:py-36" aria-labelledby="cap-title">
        <h2 id="cap-title" className="eyebrow mb-10">What we deliver</h2>
        <ol className="border-t border-ivory/10">
          {s.capabilities.map((c, i) => (
            <li key={c.title} className="group grid gap-4 border-b border-ivory/10 py-10 md:grid-cols-12 md:items-baseline md:py-14">
              <span className="text-xs tracking-[0.2em] text-bronze md:col-span-1">0{i + 1}</span>
              <h3 className="display text-3xl transition-colors duration-500 group-hover:text-bronzeLight md:col-span-6 md:text-6xl" data-split>{c.title}</h3>
              <p className="max-w-md text-ivory/65 md:col-span-5" data-fade>{c.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-navy py-24 md:py-36" aria-labelledby="process-title">
        <div className="container-x">
          <h2 id="process-title" className="display mb-16 text-big" data-lines>
            <span className="line-mask"><span className="line-inner">How we <FillWord bronze>work</FillWord></span></span>
          </h2>
          <ol className="grid gap-px bg-ivory/10 md:grid-cols-4">
            {s.process.map((p, i) => (
              <li key={p.title} className="bg-navy p-8" data-fade={i * 0.1}>
                <span className="display outline-text text-6xl">{i + 1}</span>
                <h3 className="mt-6 text-lg font-bold uppercase tracking-[0.1em]">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/65">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-24 md:py-36" aria-labelledby="related-title">
          <div className="container-x">
            <h2 id="related-title" className="display mb-14 text-big" data-split>Selected projects</h2>
            <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
              {related.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </div>
          </div>
        </section>
      )}
      <CtaSection />
    </div>
  )
}
