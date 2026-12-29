import type { Config } from 'tailwindcss';

// CrowningStylebyTC design tokens: "Reine", the night palace. See brand-dna.md.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#17100F', // the palace at night: main ground
        cocoa: { 1: '#2B1C19', 2: '#33211D', 3: '#3B2722', 4: '#442D27', 5: '#4E342D', line: '#5D4038' }, // the five steps, from the lowest to the highest
        gold: { DEFAULT: '#DDAE62', bright: '#EBC588', deep: '#80551A' }, // her crown; deep = gold text on silk (AA)
        silk: { DEFAULT: '#F2CFC4', 2: '#F8E4DC', line: '#D09E92' }, // rose silk: the light rooms
        cream: '#F6E7DF', // text on night
        haze: '#E3CDC3', // quiet text on night
        wine: '#2A1613', // text on silk
        umber: '#6B3F36', // quiet text on silk
      },
      fontFamily: { display: ['Italiana', 'Georgia', 'serif'], sans: ['"Red Hat Text"', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '84rem' },
    },
  },
  plugins: [],
} satisfies Config;
