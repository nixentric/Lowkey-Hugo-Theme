const path = require('path');

const themeDir = path.join(__dirname, '..');

const systemSans = [
  '-apple-system',
  'BlinkMacSystemFont',
  'avenir next',
  'avenir',
  'segoe ui',
  'helvetica neue',
  'helvetica',
  'Cantarell',
  'Ubuntu',
  'roboto',
  'noto',
  'arial',
  'sans-serif',
];

const systemMono = [
  'ui-monospace',
  'SFMono-Regular',
  'Menlo',
  'Monaco',
  'Consolas',
  '"Liberation Mono"',
  '"Courier New"',
  'monospace',
];

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    `${themeDir}/layouts/**/*.html`,
    // Site overrides and content. Hugo runs PostCSS from the site root.
    './layouts/**/*.html',
    './content/**/*.{html,md}',
  ],
  // Classes added by Hugo's Markdown renderer or MathJax, never written in templates.
  safelist: ['footnotes', 'MathJax_Display'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans, "Inter Variable")', '"Inter"', ...systemSans],
        heading: ['var(--font-heading, var(--font-sans, "Inter Variable"))', '"Inter"', ...systemSans],
        mono: ['var(--font-mono, ui-monospace)', ...systemMono.slice(1)],
      },
    },
  },
  plugins: [],
}

