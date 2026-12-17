import { Link } from 'react-router-dom'
import useMeta from '../lib/useMeta'

export default function NotFound() {
  useMeta('Page not found')
  return (
    <section className="container-x flex min-h-[90svh] flex-col justify-center pt-32">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="display text-mega"><span className="outline-text">Lost</span><span className="text-bronze">.</span></h1>
      <p className="mt-8 max-w-md text-ivory/70">This page has moved or never existed. Let's get you back on solid ground.</p>
      <Link to="/" className="btn-line mt-10 text-bronzeLight">Back to home</Link>
    </section>
  )
}
