/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#142B45',
        deepnavy: '#0B1B30',
        coral: {
          DEFAULT: '#C84236',
          hover: '#A93229',
        },
        gold: '#E5B749',
        paper: '#F8F6F1',
        body: '#15283B',
        muted: '#526477',
        border: '#DCE3E9',
        success: {
          DEFAULT: '#16704A',
          bg: '#EAF6EF',
        },
        warning: {
          DEFAULT: '#92560A',
          bg: '#FFF3D8',
        },
        error: {
          DEFAULT: '#B42318',
          bg: '#FDECEA',
        },
        focus: '#1B64B3',
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
    },
  },
  plugins: [],
};
