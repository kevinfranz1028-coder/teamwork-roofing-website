/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'teamwork-green': '#1A6B28',
        'teamwork-green-dark': '#185028',
        'teamwork-charcoal': '#2B2B2B',
        'teamwork-silver': '#8C8C8C',
        'teamwork-pale': '#2A2C2A',
        graphite: '#1E1F1E',
        raised: '#262726',
        paper: '#F3F2EE',
        steel: '#B4BAB8',
        'steel-dim': '#9AA19E',
        line: 'rgba(180, 186, 184, 0.28)',
        'light-bg': '#1E1F1E',
        'light-surface': '#1E1F1E',
        'light-border': 'rgba(180, 186, 184, 0.28)',
        'text-primary': '#F3F2EE',
        'text-secondary': '#B4BAB8',
        'text-muted': '#9AA19E',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'Arial', 'Helvetica', 'sans-serif'],
        display: ['var(--font-display)', 'Arial Narrow', 'Arial', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
