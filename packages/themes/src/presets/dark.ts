import { palette } from '../tokens/colors';
import { glow } from '../tokens/effects';
import { spacing } from '../tokens/spacing';
import { fontFamilyFallback, fontSize } from '../tokens/typography';
import type { ThemeConfig } from '../types';

/** 深色科技风：默认预设，与 @atom-screen/core 内置默认主题保持一致。 */
export const darkTheme: ThemeConfig = {
  name: 'dark',
  displayName: 'Dark',
  colors: {
    primary: palette.cyan,
    secondary: palette.teal,
    success: palette.green,
    warning: palette.amber,
    danger: palette.red,
    background: palette.deepSpace,
    panel: palette.panelNavy,
    border: palette.borderBlue,
    text: palette.white,
    textSecondary: palette.slate,
    textDisabled: 'rgba(139, 167, 199, 0.4)',
  },
  typography: {
    fontFamily: fontFamilyFallback,
    fontSizeBase: fontSize.base,
    fontSizeLg: fontSize.lg,
    fontSizeXl: fontSize.xl,
  },
  spacing: { ...spacing },
  effects: {
    glow: glow(palette.cyan),
    panelShadow: '0 4px 24px rgba(0, 0, 0, 0.35)',
  },
  chartPalette: [
    palette.cyan,
    palette.teal,
    palette.blue,
    palette.purple,
    palette.amber,
    palette.green,
    palette.red,
    palette.slate,
  ],
  chart: {
    textColor: palette.white,
    textSecondaryColor: palette.slate,
    borderColor: 'rgba(139, 167, 199, 0.25)',
    tooltipBackground: 'rgba(6, 21, 47, 0.92)',
  },
};
