/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './compare.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { emerald: { 500: '#10B981' } },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
