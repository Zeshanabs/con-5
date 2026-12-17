# Kharal's Ventures — Option 05: Cinematic Motion

React 18 + Vite + Tailwind CSS 3 + GSAP (ScrollTrigger, Flip) + split-type + Lenis, with a lazy-loaded
React Three Fiber glass tower in the hero.

## Run

```bash
npm install
npm run dev      # http://localhost:5175
npm run build    # production build in dist/
npm run preview  # serve the build on :5175
```

Deploy `dist/` to any static host. `public/_redirects` (Netlify-style) sends every route to `index.html`
so deep links like `/works/the-bronze-villa` work.

## Where things live

| What | File |
| --- | --- |
| Brand colours, fonts, display sizes | `tailwind.config.js` (plus a few marked `BRAND` hex values in `src/index.css`) |
| Phone, email, addresses, socials, menu + menu preview images, manifesto, showreel URL | `src/data/site.json` |
| Projects / works (title, category, specs, cover, gallery) | `src/data/projects.json` |
| Homepage chapters (01 Real Estate, 02 Construction, 03 Government) | `src/data/chapters.json` |
| Numbers (marked `*` = sample figures) | `src/data/stats.json` |
| Real-estate listings | `src/data/listings.json` |
| About timeline | `src/data/timeline.json` |
| Construction / Government page copy | `src/data/services.json` |
| SEO meta, Open Graph, JSON-LD | `index.html` (per-page titles via `useMeta()` in each page) |
| Sitemap / robots | `public/sitemap.xml`, `public/robots.txt` (update the domain if it changes) |

All content in `src/data` is **sample data** and is marked as such. Replace it before launch.

## Swap the logo

Placeholder SVGs are in `public/logo/` (`logo-light.svg`, `logo-navy.svg`, `kv-monogram.svg`,
`kv-monogram-navy.svg`). Drop the official files in with the **same filenames**. They are shown at a fixed
height with `width: auto`, so they are never stretched.

The preloader draws the monogram line by line, so its paths are also inlined in
`src/components/Monogram.jsx`. Replace those `<path>` elements with the official monogram's paths, keeping
them as strokes.

## Swap images

Every image is an Unsplash URL stored in the JSON files above. Paste a different URL (or a `/images/...`
path after putting files in `public/images/`). The hero poster (mobile, reduced motion, and the backdrop
behind the 3D tower) is `heroPoster` in `site.json`.

## Swap the showreel

`site.json` → `showreelUrl` + `showreelType`:
- `"youtube"`: use an embed URL, e.g. `https://www.youtube-nocookie.com/embed/VIDEO_ID?autoplay=1`
- `"video"`: use a direct `.mp4` URL

The current URL is a **placeholder**. The player is only mounted when the modal opens.

## Contact form

There is no backend. Submitting checks the form, opens WhatsApp (`wa.me/923342222661`) with the message
filled in, and shows a success state. The number is `whatsapp` in `site.json`.

## Motion and accessibility

- Lenis smooth scroll is driven by GSAP's ticker. Every ScrollTrigger is created inside `gsap.context` and
  reverted when the route changes. Triggers refresh after images and fonts load, and after page transitions.
- `prefers-reduced-motion`: Lenis, pinning, parallax, the horizontal pin, the custom cursor and the marquee
  are all off. Simple fades are used instead.
- Mobile (<768px): large type (~62px), no custom cursor, the works reel becomes a native swipe
  (scroll-snap), and the hero shows a poster image instead of the 3D tower.
- Skip link, visible focus rings, a focus-trapped full-screen menu (Escape closes it), and a keyboard-scrollable
  gallery.
