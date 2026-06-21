/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0A0B0D',
          panel: '#131519',
          panelhover: '#1A1D22',
          border: '#232730',
        },
        ink: {
          DEFAULT: '#ECEAE6',
          muted: '#8B8E96',
          faint: '#5C5F66',
        },
        amber: {
          DEFAULT: '#F2A33C',
          dim: '#8A5E26',
          glow: '#F2A33C33',
        },
        teal: {
          DEFAULT: '#4DD9C0',
          dim: '#2C7D70',
        },
        ok: '#3DD68C',
        err: '#E5484D',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        panel: '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 24px -8px rgba(0,0,0,0.5)',
        glow: '0 0 0 1px #F2A33C22, 0 0 32px -8px #F2A33C44',
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, #ffffff08 1px, transparent 1px), linear-gradient(to bottom, #ffffff08 1px, transparent 1px)',
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        rise: 'rise 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: 1 }, '50%, 100%': { opacity: 0 } },
        rise: { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
