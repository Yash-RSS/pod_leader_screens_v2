/**
 * Design tokens from Stitch "Pod Leader — Interactive Prototype"
 * Mobile canvas: 390 × 884
 */

export const colors = {
  accentAmber: '#FCA028',
  onAccentAmber: '#1C1F51',
  accentSoft: '#FFE8CB',
  onAccentSoft: '#1C1F51',
  destructiveBright: '#EC6969',
  onDestructiveBright: '#14163A',
  success: '#1F7A4C',
  onSuccess: '#FFFDF8',
  successSoft: '#E3F5EC',
  onSuccessSoft: '#1F7A4C',
  light: {
    surface: '#FFF6EB',
    onSurface: '#1C1F51',
    surfaceCard: '#FFFDF8',
    onSurfaceCard: '#1C1F51',
    surface2: '#FEEDD6',
    onSurface2: '#1C1F51',
    border: '#FFE8CB',
    primary: '#1C1F51',
    onPrimary: '#FFFDF8',
    muted: '#5C5F86',
    accent: '#FCA028',
    onAccent: '#1C1F51',
    destructive: '#C24848',
    onDestructive: '#FFFDF8',
    destructiveSoft: '#FDECEC',
    onDestructiveSoft: '#BB4646',
  },
  dark: {
    surface: '#14163A',
    onSurface: '#FFFDF8',
    surfaceCard: '#20235A',
    onSurfaceCard: '#FFFDF8',
    surface2: '#2B2F6E',
    onSurface2: '#FFFDF8',
    border: '#34386E',
    primary: '#FDB85E',
    onPrimary: '#14163A',
    muted: '#A7AAD0',
    accent: '#FDB85E',
    onAccent: '#14163A',
    destructive: '#EC6969',
    onDestructive: '#14163A',
    destructiveSoft: '#3B1F2B',
    onDestructiveSoft: '#FFD6D6',
  },
} as const;

export const radii = {
  sm: 4,
  default: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const spacing = {
  gutterXs: 4,
  gutterSm: 8,
  gutterMd: 12,
  gutterLg: 16,
  gutterXl: 24,
  section: 32,
  pageMargin: 16,
} as const;

export const typography = {
  fontFamily: {
    sans: 'PlusJakartaSans',
    mono: 'JetBrainsMono',
  },
  heroMetric: { fontSize: 32, lineHeight: 36, letterSpacing: -0.5, fontWeight: '800' as const },
  headlineLg: { fontSize: 22, lineHeight: 28, letterSpacing: -0.25, fontWeight: '600' as const },
  headlineMd: { fontSize: 18, lineHeight: 24, letterSpacing: -0.15, fontWeight: '600' as const },
  titleSm: { fontSize: 16, lineHeight: 22, fontWeight: '600' as const },
  bodyMd: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
  labelMd: { fontSize: 13, lineHeight: 18, fontWeight: '600' as const },
  labelSm: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const },
  monoId: { fontSize: 11, lineHeight: 16, fontWeight: '400' as const },
} as const;

export const motion = {
  press: { duration: 120, easing: 'ease-out' },
  fade: { duration: 180, easing: 'ease-out' },
  sheetEnter: { duration: 220, easing: 'cubic-bezier(0.2, 0, 0, 1)' },
} as const;

export const layout = {
  phoneWidth: 390,
  phoneMinHeight: 884,
  tapTarget: 48,
  inputMinHeight: 44,
} as const;
