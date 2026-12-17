# OPTION 05: CINEMATIC MOTION (Immersive, brand first)

Build an immersive, award-style, heavily animated website for KHARAL'S VENTURES (SMC-PRIVATE) LIMITED, an Islamabad company doing real estate, construction and government contracting. This design direction is called "Cinematic Motion". The goal is a strong "wow" on first visit to impress investors and premium clients. It tells the company story through scroll-driven animation, huge typography and a sideways-scrolling project reel. Performance and accessibility must still be good.

## TECH STACK
- Next.js 14 (or React + Vite) + Tailwind CSS
- GSAP (ScrollTrigger, SplitText or a split-type alternative, Flip), Lenis smooth scroll
- Optional: Three.js / React Three Fiber for one 3D element (a rotating glass tower made of navy glass with bronze accents)
- Optional: Barba.js-style page transitions (or Next.js route transitions with GSAP)

## BRAND (do not change)
- Very dark navy #051D24 (dominant), navy #082B36, bronze #AA784E, light bronze #C99A6B, ivory #F6F1E7
- Display type: Montserrat ExtraBold (800), uppercase, 180–220px on desktop, with alternating SOLID and OUTLINED words (transparent fill, 2px ivory stroke). Secondary: Cinzel for project titles. Body: Montserrat.
- Use the uploaded logo exactly (light version).

## CONTACT
- Phone / WhatsApp: 0334-2222661 · Email: info@kharalsventures.com · J Block, Gulberg Residencia, Islamabad | DHA-2, Islamabad

## HOMEPAGE: SCROLL STORY
1. PRELOADER: a counter from 0% to 100% in bronze. The KV monogram is drawn line by line, then a split-curtain reveals the hero.
2. MINIMAL HEADER: logo on the left; on the right "LET'S TALK — 0334-2222661" in bronze and a "MENU ═" toggle. The menu opens a full-screen navy overlay with huge links (Home, About, Real Estate, Construction, Govt. Projects, Works, Contact), each with a hover image preview that follows the cursor. A thin scroll-progress line runs under the header and fills with bronze.
3. HERO:
   - Small bronze eyebrow: "KHARAL'S VENTURES — EST. ISLAMABAD"
   - Giant type over two lines: "BUILDING" (solid ivory) / "LEGACIES." (outlined, with a bronze full stop)
   - Behind the type, on the right: a tall glass tower (video loop or 3D) with lit windows, fading into the background with gradients.
   - Bottom-left: "Real estate, construction and public works — told through the places we create. Scroll to step inside."
   - Bottom-right: a round "▶ PLAY SHOWREEL" button that opens a full-screen video modal.
   - A custom cursor: a bronze circle (96px) with a soft halo, showing "SCROLL" over the hero, "DRAG" over sliders and "VIEW" over projects.
4. MANIFESTO (pinned): a statement in very large text, about 3 lines, where the words fill from 20% to 100% opacity as you scroll: "We buy land with care, build with discipline and deliver homes, buildings and public works that stand for generations."
5. THREE CHAPTERS (pinned, stacked cards): each chapter takes the full screen and scrolls over the previous one: 01 Real Estate → 02 Construction → 03 Government Projects. Each has a big number, a title, 2 lines of text, a key stat and an "Explore" link. The image inside each card zooms slowly.
6. SELECTED WORKS (horizontal scroll): title "Selected Works" (with "Works" outlined) and a counter "02 / 06". The section pins while the project cards (520px wide, 440px tall images) scroll horizontally, with a bronze progress bar at the bottom. Each card shows a Cinzel title and a small letter-spaced category: "The Bronze Villa — DHA II · RESIDENTIAL", "Residencia Heights — GULBERG · CONSTRUCTION", "Link Road Upgrade — PUBLIC SECTOR", and so on. On hover the image scales and the cursor shows "VIEW". Clicking opens the project with a Flip transition.
7. NUMBERS: huge counters that animate in sequence (Projects*, Sq ft*, Clients*, Years*).
8. MARQUEE: an endless strip of outlined text "REAL ESTATE • CONSTRUCTION • GOVERNMENT PROJECTS •" that speeds up with scroll velocity.
9. CTA: a full-screen "LET'S BUILD SOMETHING THAT LASTS" with a giant magnetic button "START A PROJECT", plus phone, email and WhatsApp.
10. FOOTER: a giant outlined "KHARAL'S" that fills with bronze as you reach the bottom, plus links, contacts and social icons.
- A floating WhatsApp button (can be minimal: a bronze outline that turns green on hover): https://wa.me/923342222661

## INNER PAGES
- Works index (grid/list toggle, filter by Real Estate / Construction / Government), project detail (full-bleed hero, specs, gallery, next-project transition), About (story told as a scroll timeline), Real Estate (listings with the same motion language), Contact (big form with animated floating labels).

## ANIMATIONS (core of this design)
- Lenis smooth scroll everywhere. Split-text line reveals on every heading. Outlined words fill on scroll.
- Parallax depth layers (the tower moves slower than the text). The image inside each frame scales from 1.2 to 1 on enter.
- Pinned sections: the manifesto, the stacked chapters, and the horizontal works reel.
- Magnetic buttons. A custom cursor that changes its label by context.
- Page transitions: a bronze panel wipes across the screen with the monogram in its centre.
- Respect prefers-reduced-motion: turn off pinning and parallax and use simple fades instead.

## MOBILE
- Keep the big type (about 62px), drop the custom cursor, and turn the horizontal reel into native swipe. Use a poster image instead of video, and a full-screen menu.

## PERFORMANCE & QUALITY
- Lazy-load video and 3D. Lighthouse 85+ on mobile. Semantic HTML, alt text, keyboard navigation, focus states, SEO meta and Open Graph tags.
