import { useEffect } from 'react'

// Per-page <title> and meta description. Change page titles where each page calls useMeta().
export default function useMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — Kharal's Ventures` : "Kharal's Ventures — Building Legacies"
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    }
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
  }, [title, description])
}
