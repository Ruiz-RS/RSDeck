import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#030014',
          900: '#05050A',
          800: '#0B0920',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Cascadia Mono', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.28' },
          '50%': { opacity: '0.92' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.72', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.02)' },
        },
      },
      animation: {
        twinkle: 'twinkle 5s ease-in-out infinite',
        'twinkle-slow': 'twinkle 8s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
