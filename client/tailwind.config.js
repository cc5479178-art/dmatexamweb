/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        mist: 'var(--mist)',
        sky: 'var(--sky)',
        lavender: 'var(--lavender)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        navy: 'var(--navy)',
        'navy-deep': 'var(--navy-deep)',
        coral: 'var(--coral)',
        'coral-dark': 'var(--coral-dark)',
        gold: 'var(--gold)',
        signal: 'var(--signal)',
        success: 'var(--success)',
        line: 'var(--line)',
        control: 'var(--control)',
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Atkinson Hyperlegible Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        site: '1240px',
      },
      boxShadow: {
        menu: '0 12px 32px rgb(21 40 59 / .14)',
      },
      borderRadius: {
        control: '8px',
        panel: '12px',
      },
    },
  },
  plugins: [],
};
