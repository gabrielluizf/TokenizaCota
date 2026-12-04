import { loadFont as loadDisplay } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadSans } from '@remotion/google-fonts/Inter';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';

const displayFont = loadDisplay('normal', {
  weights: ['700', '800'],
  subsets: ['latin'],
  ignoreTooManyRequestsWarning: true,
});
const sansFont = loadSans('normal', {
  weights: ['400', '600', '700'],
  subsets: ['latin'],
  ignoreTooManyRequestsWarning: true,
});
const monoFont = loadMono('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
  ignoreTooManyRequestsWarning: true,
});

/**
 * Paleta oficial Hacklab Glina (referencia: assets/css/identity.css)
 * Marfim #F4F2ED, Areia #EAE6DC, Cartao #FAF8F3, Carvao #2C2924 / #241F1B, Bronze AA #8A6943 / #A0805A.
 */
export const THEME = {
  colors: {
    paper: '#F4F2ED',
    sand: '#EAE6DC',
    surface: '#FAF8F3',
    ink: '#241F1B',
    charcoal: '#2C2924',
    buttonText: '#F2EFE7',
    muted: '#5C5852',
    border: 'rgba(44, 41, 36, 0.2)',
    petrol: '#2C2924',
    petrolDark: '#1D1A17',
    petrolLight: '#EAE6DC',
    terracotta: '#8A6943',
    terracottaDark: '#6E5232',
    terracottaLight: '#F3ECE2',
    emerald: '#355E47',
    emeraldBg: '#EBF3EE',
    red: '#9E3A32',
    redBg: '#FBECEB',
    amber: '#836323',
    amberBg: '#F7F1E1',
    white: '#FFFFFF',
  },
  fonts: {
    display: displayFont.fontFamily,
    sans: sansFont.fontFamily,
    mono: monoFont.fontFamily,
  },
  safeZone: {
    marginX: 84,
    marginTop: 48,
    captionBottom: 108, // 10% inferior de 1080
  },
} as const;
