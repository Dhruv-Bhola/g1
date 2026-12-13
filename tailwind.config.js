/** Design tokens from the brief live here. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0E0C',
        surface: '#121714',
        hover: '#18201B',
        line: '#222A25',
        ink: '#F2F5F3',
        muted: '#8C9A91',
        sage: '#D4E4C8',
        moss: '#7FA88A',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: { tightest: '-0.03em', meta: '0.12em' },
    },
  },
  plugins: [],
};
