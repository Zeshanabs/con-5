import { useRef, useState } from 'react'
import site from '../data/site.json'
import usePageFx from '../hooks/usePageFx'
import useMeta from '../lib/useMeta'
import FillWord from '../components/FillWord'
import Magnetic from '../components/Magnetic'
import { Icon } from '../components/Icons'
import { waLink } from '../lib/whatsapp'
import { gsap, prefersReducedMotion } from '../lib/motion'

// CONTACT: big form with animated floating labels. No backend — submitting opens WhatsApp with
// the message pre-filled and shows a success state. Interest options: edit INTERESTS below.
const INTERESTS = ['Buying / selling property', 'Construction project', 'Government / public works', 'Investment partnership', 'Something else']

function Field({ id, label, as = 'input', required, children, ...rest }) {
  const Tag = as
  return (
    <div className="field">
      <Tag id={id} name={id} className="field__input" placeholder=" " required={required} {...rest}>{children}</Tag>
      <label htmlFor={id} className="field__label">{label}{required && <span className="text-bronze"> *</span>}</label>
      <span className="field__bar" aria-hidden="true" />
    </div>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const success = useRef(null)
  const [sent, setSent] = useState(false)
  const [interest, setInterest] = useState('')
  const [error, setError] = useState('')
  useMeta('Contact', `Talk to Kharal's Ventures — ${site.phone} · ${site.email} · ${site.addresses.join(' | ')}`)
  usePageFx(ref)

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      setError('Please fill in your name, phone and a short message.')
      form.reportValidity()
      return
    }
    setError('')
    const d = Object.fromEntries(new FormData(form))
    const text = [
      "Hello Kharal's Ventures,",
      '',
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      d.email ? `Email: ${d.email}` : null,
      d.interest ? `Interested in: ${d.interest}` : null,
      '',
      d.message,
    ].filter((l) => l !== null).join('\n')
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
    setSent(true)
    form.reset()
    setInterest('')
    requestAnimationFrame(() => {
      success.current?.focus()
      if (!prefersReducedMotion()) gsap.from(success.current?.querySelectorAll('.s-anim') || [], { yPercent: 110, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out' })
    })
  }

  return (
    <div ref={ref}>
      <section className="container-x pb-16 pt-36 md:pt-48">
        <p className="eyebrow mb-6" data-fade>Contact</p>
        <h1 className="display text-mega" data-lines>
          <span className="line-mask"><span className="line-inner">Let's</span></span>
          <span className="line-mask"><span className="line-inner"><FillWord>talk</FillWord><span className="text-bronze">.</span></span></span>
        </h1>
      </section>

      <section className="container-x grid gap-20 pb-28 md:pb-40 lg:grid-cols-12" aria-label="Contact form and details">
        <div className="lg:col-span-7">
          {sent ? (
            <div ref={success} tabIndex={-1} className="border border-bronze/40 p-8 md:p-14" role="status" aria-live="polite">
              <div className="line-mask"><p className="s-anim eyebrow">Message ready</p></div>
              <div className="line-mask mt-6"><h2 className="s-anim display text-5xl md:text-7xl">Thank you<span className="text-bronze">.</span></h2></div>
              <p className="s-anim mt-6 max-w-md text-ivory/70">WhatsApp has opened with your message pre-filled — just press send. If it didn't open, call us on <a className="text-bronzeLight underline" href={`tel:${site.phoneIntl}`}>{site.phone}</a> or email <a className="text-bronzeLight underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
              <button type="button" onClick={() => setSent(false)} className="btn-line s-anim mt-10 text-bronzeLight">Send another message</button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="grid gap-10" data-fade aria-describedby={error ? 'form-error' : undefined}>
              <div className="grid gap-10 md:grid-cols-2">
                <Field id="name" label="Your name" required autoComplete="name" />
                <Field id="phone" label="Phone / WhatsApp" required type="tel" autoComplete="tel" inputMode="tel" />
              </div>
              <Field id="email" label="Email (optional)" type="email" autoComplete="email" />
              <Field id="interest" label="I'm interested in" as="select" value={interest} data-filled={interest ? 'true' : 'false'} onChange={(e) => setInterest(e.target.value)}>
                <option value="" disabled hidden />
                {INTERESTS.map((o) => <option key={o} value={o}>{o}</option>)}
              </Field>
              <Field id="message" label="Tell us about your project" as="textarea" required rows={5} />
              {error && <p id="form-error" className="text-sm text-bronzeLight" role="alert">{error}</p>}
              <div className="flex flex-wrap items-center gap-8">
                <Magnetic>
                  <button type="submit" className="group flex h-36 w-36 items-center justify-center rounded-full bg-bronze text-center text-xs font-bold uppercase tracking-[0.25em] text-ivory transition-colors duration-500 hover:bg-bronzeLight md:h-44 md:w-44">
                    <span className="pointer-events-none flex flex-col items-center gap-2"><Icon.whatsapp width={22} height={22} />Send via<br />WhatsApp</span>
                  </button>
                </Magnetic>
                <p className="max-w-xs text-xs leading-relaxed text-ivory/50">Submitting opens WhatsApp with your message pre-filled. Nothing is stored on this website.</p>
              </div>
            </form>
          )}
        </div>

        <aside className="space-y-12 lg:col-span-4 lg:col-start-9" aria-label="Contact details">
          {[
            { k: 'Call / WhatsApp', v: site.phone, href: `tel:${site.phoneIntl}`, I: Icon.phone },
            { k: 'Email', v: site.email, href: `mailto:${site.email}`, I: Icon.mail },
          ].map(({ k, v, href, I }) => (
            <div key={k} data-fade>
              <p className="eyebrow mb-3 flex items-center gap-3"><I width={16} height={16} /> {k}</p>
              <a href={href} className="break-words text-xl font-bold transition-colors hover:text-bronze md:text-2xl">{v}</a>
            </div>
          ))}
          <div data-fade>
            <p className="eyebrow mb-3 flex items-center gap-3"><Icon.pin width={16} height={16} /> Offices</p>
            <ul className="space-y-2 text-lg text-ivory/80">{site.addresses.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
          <div data-fade>
            <p className="eyebrow mb-3">Hours</p>
            <p className="text-ivory/70">Monday – Saturday · 10:00 – 19:00</p>
          </div>
        </aside>
      </section>
    </div>
  )
}
