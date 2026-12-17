/** @type {import('tailwindcss').Config} */
// BRAND COLOURS & FONTS live here. Change a hex value below and it updates site-wide.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#051D24',      // very dark navy (dominant background)
        navy: '#082B36',     // navy (cards, overlays)
        bronze: '#AA784E',   // bronze (accents, progress, CTA)
        bronzeLight: '#C99A6B', // light bronze (hover / eyebrow)
        ivory: '#F6F1E7',    // ivory (text)
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        serif: ['Cinzel', 'Georgia', 'serif'],
        body: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // giant display sizes: ~62px on mobile -> ~210px on desktop
        mega: ['clamp(3.875rem, 14vw, 13.5rem)', { lineHeight: '0.86', letterSpacing: '-0.03em' }],
        huge: ['clamp(3rem, 9vw, 9rem)', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        big: ['clamp(2.25rem, 5.5vw, 5.5rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
      },
      letterSpacing: { eyebrow: '0.32em' },
    },
  },
  plugins: [],
}
