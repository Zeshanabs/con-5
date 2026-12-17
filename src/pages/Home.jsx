import { useRef } from 'react'
import usePageFx from '../hooks/usePageFx'
import useMeta from '../lib/useMeta'
import Hero from '../components/home/Hero'
import Manifesto from '../components/home/Manifesto'
import Chapters from '../components/home/Chapters'
import WorksReel from '../components/home/WorksReel'
import Numbers from '../components/home/Numbers'
import Marquee from '../components/home/Marquee'
import CtaSection from '../components/CtaSection'

// HOMEPAGE scroll story. Reorder / remove sections here.
export default function Home() {
  const ref = useRef(null)
  useMeta(null, "Kharal's Ventures — Islamabad real estate, construction and government contracting. Building legacies that stand for generations.")
  usePageFx(ref)
  return (
    <div ref={ref}>
      <Hero />
      <Manifesto />
      <Chapters />
      <WorksReel />
      <Numbers />
      <Marquee />
      <CtaSection />
    </div>
  )
}
