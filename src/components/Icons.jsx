// Simple inline icons (no external icon font).
const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
export const Icon = {
  whatsapp: (p) => (
    <svg {...base} {...p}><path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.6l-4.5.9z" /><path d="M9 8.5c.2 2.6 2.9 5.4 5.6 5.7l1.3-1.3-1.9-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-1.9L9 8.5z" /></svg>
  ),
  phone: (p) => (<svg {...base} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>),
  mail: (p) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 7l9 6 9-6" /></svg>),
  pin: (p) => (<svg {...base} {...p}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>),
  arrow: (p) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>),
  arrowUpRight: (p) => (<svg {...base} {...p}><path d="M7 17L17 7M8 7h9v9" /></svg>),
  play: (p) => (<svg {...base} {...p} fill="currentColor" stroke="none"><path d="M8 5v14l11-7z" /></svg>),
  close: (p) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>),
  grid: (p) => (<svg {...base} {...p}><rect x="4" y="4" width="7" height="7" /><rect x="13" y="4" width="7" height="7" /><rect x="4" y="13" width="7" height="7" /><rect x="13" y="13" width="7" height="7" /></svg>),
  list: (p) => (<svg {...base} {...p}><path d="M4 6h16M4 12h16M4 18h16" /></svg>),
  facebook: (p) => (<svg {...base} {...p}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></svg>),
  instagram: (p) => (<svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></svg>),
  linkedin: (p) => (<svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>),
  youtube: (p) => (<svg {...base} {...p}><rect x="2.5" y="5.5" width="19" height="13" rx="3" /><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" /></svg>),
}
