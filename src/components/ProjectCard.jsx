import { Link } from 'react-router-dom'
import { Flip, flipStore, prefersReducedMotion } from '../lib/motion'

// Project card (Cinzel title + letter-spaced category). Clicking records a GSAP Flip state so the
// image morphs into the project hero (see pages/Project.jsx).
export function captureFlip(e, slug) {
  if (prefersReducedMotion()) return
  const img = e.currentTarget.querySelector('[data-flip-id]')
  if (!img) return
  flipStore.state = Flip.getState(img)
  flipStore.slug = slug
}

export default function ProjectCard({ project: p, index = 0, className = '', imgClass = 'aspect-[4/3]', headingLevel = 3 }) {
  const H = `h${headingLevel}`
  return (
    <article className={`group ${className}`}>
      <Link to={`/works/${p.slug}`} onClick={(e) => captureFlip(e, p.slug)} data-cursor="view" className="block" aria-label={`${p.title} — ${p.location}, ${p.tag}`}>
        <div className={`relative overflow-hidden bg-navy ${imgClass}`}>
          <img
            src={p.cover} alt={`${p.title}, ${p.location}`} loading="lazy" data-flip-id={`project-${p.slug}`}
            className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-110 group-focus-visible:scale-110"
          />
          <div className="absolute inset-0 bg-ink/20 transition-colors duration-700 group-hover:bg-transparent" />
          <span className="absolute left-4 top-4 text-xs font-semibold tracking-[0.2em] text-ivory/80">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <H className="font-serif text-2xl font-bold leading-tight text-ivory transition-colors duration-500 group-hover:text-bronzeLight md:text-[1.75rem]">{p.title}</H>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-bronze">
              {p.location} · {p.tag}
            </p>
          </div>
          <span className="mt-1 text-xs tracking-[0.2em] text-ivory/50">{p.year}</span>
        </div>
      </Link>
    </article>
  )
}
