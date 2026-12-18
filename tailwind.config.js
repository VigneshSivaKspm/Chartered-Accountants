/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#142638',
        'deep-navy': '#0D1B29',
        'executive-blue': '#28445A',
        brass: '#B49A61',
        bronze: '#806536',
        ivory: '#F8F6F0',
        parchment: '#EBE7DD',
        graphite: '#242B30',
        'muted-slate': '#5B6670',
        'ledger-border': '#DADFD9',
        'soft-green': '#E5EFE9',
        'deep-green': '#315F4D',
        'mist-blue': '#E9EFF4',
        'silver-slate': '#B9C5CF',
      },
      fontFamily: {
        serif: ['"Libre Baskerville"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        editorial: '1440px',
        content: '1264px',
      },
      borderRadius: {
        btn: '6px',
        panel: '10px',
        photo: '12px',
      },
    },
  },
  plugins: [],
};
