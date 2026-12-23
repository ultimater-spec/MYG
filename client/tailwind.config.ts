import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        myg: {
          orange: '#FF6A00',
          'orange-hover': '#E55F00',
          'orange-soft': '#FFF3EB',
          black: '#111111',
          charcoal: '#1C1C1C',
          white: '#FFFFFF',
          surface: '#F5F5F5',
          'surface-alt': '#EBEBEB',
          border: '#E5E5E5',
          'border-dark': '#262626',
          muted: '#6B6B6B',
          'muted-dark': '#A3A3A3',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['clamp(3.25rem, 8vw, 7.5rem)', { lineHeight: '0.94', letterSpacing: '-0.04em' }],
        'display-xl': ['clamp(2.5rem, 5.5vw, 5rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(2rem, 3.8vw, 3.5rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
      },
      maxWidth: {
        container: '1440px',
      },
      spacing: {
        header: '72px',
        announcement: '36px',
      },
      borderRadius: {
        none: '0px',
        xs: '2px',
        sm: '4px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'marquee-x': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee-x 32s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;

