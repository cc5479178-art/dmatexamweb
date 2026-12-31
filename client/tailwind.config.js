/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        mist: 'var(--mist)',
        sky: 'var(--sky)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        spruce: 'var(--spruce)',
        'spruce-deep': 'var(--spruce-deep)',
        marigold: 'var(--marigold)',
        signal: 'var(--signal)',
        line: 'var(--line)',
        control: 'var(--control)',
      },
      fontFamily: {
        heading: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Atkinson Hyperlegible Next"', 'system-ui', 'sans-serif'],
        mono: ['"Atkinson Hyperlegible Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        site: '1200px',
      },
      boxShadow: {
        menu: '0 12px 32px rgb(16 35 31 / .14)',
      },
      borderRadius: {
        control: '6px',
        panel: '10px',
      },
    },
  },
  plugins: [],
};
