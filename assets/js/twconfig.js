/* Block of Time — Tailwind Play CDN configuration
   Design tokens derived from the existing brand:
   - charcoal/near-black primary (was #303030)
   - modernised teal/emerald accent (from the mint pricing badges)
   - warm paper background + kraft amber as a sparing secondary  */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink:      { DEFAULT: '#14161B', soft: '#23262F', muted: '#5A5F6B', faint: '#8A8F99' },
        paper:    '#FBFAF6',
        cloud:    '#F2F0E9',
        line:     '#E5E2D9',
        emerald:  { DEFAULT: '#0E9E77', bright: '#16C08C', deep: '#0A7A5C', tint: '#E7F4EE' },
        amber:    { DEFAULT: '#C9822B', tint: '#F7ECD9' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        tile: '18px',
        xl2:  '28px',
      },
      boxShadow: {
        tile:  '0 1px 0 0 #E5E2D9, 0 18px 40px -24px rgba(20,22,27,0.28)',
        lift:  '0 24px 60px -28px rgba(20,22,27,0.40)',
        ring:  '0 0 0 1px #E5E2D9',
      },
      maxWidth: { content: '1200px' },
      letterSpacing: { tightest: '-0.04em' },
    },
  },
};
