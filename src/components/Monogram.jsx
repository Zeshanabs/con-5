// KV monogram drawn as SVG strokes (used by the preloader line-drawing and the page-transition panel).
// >>> PLACEHOLDER PATHS: replace the <rect>/<path> elements below with the official monogram's
//     paths (copy them from public/logo/kv-monogram.svg once the official file is supplied).
//     Keep stroke-based paths so the "drawn line by line" animation still works.
export default function Monogram({ className = '', ivory = '#F6F1E7', bronze = '#AA784E', title }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <rect className="mono-path" x="4" y="4" width="112" height="112" stroke={bronze} strokeWidth="2" />
      <path className="mono-path" d="M26 28 V92 M26 60 L54 28 M34 52 L56 92" stroke={ivory} strokeWidth="5" strokeLinecap="square" />
      <path className="mono-path" d="M62 28 L80 92 L98 28" stroke={ivory} strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
      <path className="mono-path" d="M70 100 L92 20" stroke={bronze} strokeWidth="6" />
    </svg>
  )
}
