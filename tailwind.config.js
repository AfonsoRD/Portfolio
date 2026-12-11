/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07080a',
          900: '#0b0d10',
          850: '#101318',
          800: '#151a21',
          700: '#1f2630',
          600: '#2b3440'
        },
        fog: {
          100: '#e8edf2',
          300: '#b4bfcc',
          500: '#7d8a99',
          600: '#5b6675'
        },
        accent: {
          DEFAULT: '#3ee0d0',
          dim: '#1f8f86',
          glow: 'rgba(62, 224, 208, 0.14)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      screens: {
        xs: '450px'
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: 1 }, '50%, 100%': { opacity: 0 } },
        pulseDot: {
          '0%': { boxShadow: '0 0 0 0 rgba(62,224,208,0.6)' },
          '100%': { boxShadow: '0 0 0 10px rgba(62,224,208,0)' }
        }
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        pulseDot: 'pulseDot 1.8s ease-out infinite'
      }
    }
  },
  plugins: []
};
