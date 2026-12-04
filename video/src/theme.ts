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

export const THEME = {
  colors: {
    paper: '#FAF8F5',
    surface: '#FFFFFF',
    ink: '#0F172A',
    muted: '#475569',
    border: '#CBD5E1',
    petrol: '#0D5C63',
    petrolDark: '#094348',
    petrolLight: '#E6F2F3',
    terracotta: '#C85A17',
    terracottaDark: '#A34710',
    terracottaLight: '#FDF0E8',
    emerald: '#15803D',
    emeraldBg: '#ECFDF5',
    red: '#B91C1C',
    redBg: '#FEF2F2',
    amber: '#B45309',
    amberBg: '#FEF3C7',
    white: '#FFFFFF',
  },
  fonts: {
    display: displayFont.fontFamily,
    sans: sansFont.fontFamily,
    mono: monoFont.fontFamily,
  },
  safeZone: {
    marginX: 96, // 5% de 1920
    marginTop: 54, // 5% de 1080
    captionBottom: 108, // 10% inferior de 1080
  },
} as const;
