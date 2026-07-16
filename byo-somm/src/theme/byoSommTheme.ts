import {defineTheme} from '@astryxdesign/core/theme';

/**
 * BYO somm — bold, illustration-led theme.
 *
 * Sampled from the hand-drawn brand illustrations:
 *   sage green   #9EAF92 (hero / brand surface)
 *   warm cream   #F4EFE2 (page)      paper #FCF9F1 (cards)
 *   ink / lines  #201C17
 *   wine red     #A62E33 -> #8E2A2E behind white text (AA)
 *   burgundy     #7B2233   cork gold #D89A3A
 *
 * The layout personality (colour blocks, hero panels, chunky outlines) is
 * driven by globals.css; this theme wires the Astryx primitives to match.
 */
export const byoSommTheme = defineTheme({
  name: 'byo-somm',

  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {
      family: 'Inter',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    },
    heading: {
      family: 'Fraunces',
      fallbacks: 'Georgia, "Times New Roman", serif',
      weights: {1: 'bold', 2: 'bold', 3: 'bold', 4: 'bold'},
    },
    code: {
      family: 'ui-monospace',
      fallbacks:
        '"SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
  },

  motion: {fast: 120, medium: 240, slow: 560, ratio: 0.82},

  tokens: {
    // Backgrounds — warm cream canvas, near-white paper cards
    '--color-background-body': ['#F4EFE2', '#211C15'],
    '--color-background-surface': ['#FCF9F1', '#2A241B'],
    '--color-background-card': ['#FCF9F1', '#2A241B'],
    '--color-background-popover': ['#FCF9F1', '#322B20'],
    '--color-background-muted': ['#ECE4D2', '#2A241B'],

    // Accent — wine red (darkened for AA behind white text)
    '--color-accent': ['#8E2A2E', '#E58A82'],
    '--color-accent-muted': ['#A62E331F', '#E58A8233'],
    '--color-text-accent': ['#8E2A2E', '#EA9E92'],
    '--color-icon-accent': ['#8E2A2E', '#E58A82'],
    '--color-on-accent': ['#FFFFFF', '#201C17'],

    // Text — warm ink
    '--color-text-primary': ['#201C17', '#F5EFE2'],
    '--color-text-secondary': ['#5A5346', '#BCB2A0'],
    '--color-text-disabled': ['#9A9284', '#6C6558'],
    '--color-icon-primary': ['#201C17', '#F5EFE2'],
    '--color-icon-secondary': ['#5A5346', '#BCB2A0'],

    // Status — greens/golds tuned to the sage palette
    '--color-success': ['#4A6340', '#A8C79A'],
    '--color-success-muted': ['#7F947A22', '#7F947A40'],
    '--color-warning': ['#946A12', '#E7C060'],
    '--color-warning-muted': ['#D89A3A2E', '#D89A3A40'],
    '--color-error': ['#A5361F', '#F0A08C'],
    '--color-error-muted': ['#A5361F22', '#F0A08C33'],

    // Borders — bold ink outlines applied via .byo-sticker in globals.css
    '--color-border': ['#E3D9C5', '#3C352A'],
    '--color-border-emphasized': ['#201C17', '#F5EFE2'],
    '--color-track': ['#E0D5C0', '#3C352A'],
    '--color-shadow': ['rgba(32, 28, 23, 0.16)', 'rgba(0, 0, 0, 0.4)'],

    // Chunky, playful radii
    '--radius-page': '28px',
    '--radius-container': '20px',
    '--radius-element': '14px',
    '--radius-inner': '8px',
  },

  components: {
    button: {
      base: {fontWeight: '700', letterSpacing: '0.01em'},
    },
  },
});

export default byoSommTheme;
