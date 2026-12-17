import { Link } from 'react-router-dom'
import site from '../data/site.json'
import Magnetic from './Magnetic'
import FillWord from './FillWord'
import { Icon } from './Icons'
import { waLink } from '../lib/whatsapp'

// Full-screen CTA with a giant magnetic "START A PROJECT" button. Text: edit below.
export default function CtaSection() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy py-28" aria-labelledby="cta-title">
      <div className="absolute inset-0 opacity-25" aria-hidden="true">
        <div className="absolute inset-[-10%]" data-parallax="0.25">
          <img src={site.ctaImage} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/70 to-navy" />
      </div>
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow mb-6" data-fade>Start a conversation</p>
          <h2 id="cta-title" className="display text-huge" data-lines>
            <span className="line-mask"><span className="line-inner">Let's build</span></span>
            <span className="line-mask"><span className="line-inner"><FillWord>something</FillWord></span></span>
            <span className="line-mask"><span className="line-inner">that lasts<span className="text-bronze">.</span></span></span>
          </h2>
          <ul className="mt-12 flex flex-col gap-4 text-sm md:flex-row md:gap-10" data-fade>
            <li><a href={`tel:${site.phoneIntl}`} className="btn-line"><Icon.phone width={16} height={16} /> {site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="btn-line"><Icon.mail width={16} height={16} /> {site.email}</a></li>
            <li><a href={waLink("Hello, I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="btn-line"><Icon.whatsapp width={16} height={16} /> WhatsApp</a></li>
          </ul>
        </div>
        <div className="flex justify-center lg:col-span-4 lg:justify-end" data-fade="0.2">
          <Magnetic strength={0.45}>
            <Link to="/contact" className="group relative grid h-56 w-56 place-items-center rounded-full bg-bronze text-center text-ivory transition-colors duration-500 hover:bg-bronzeLight md:h-72 md:w-72">
              <span className="pointer-events-none flex flex-col items-center gap-3 text-sm font-bold uppercase tracking-[0.28em]">
                Start a<br />project
                <Icon.arrowUpRight width={26} height={26} className="transition-transform duration-500 group-hover:rotate-45" />
              </span>
              <span className="absolute inset-[-14px] rounded-full border border-bronze/40 transition-transform duration-700 group-hover:scale-110" aria-hidden="true" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
