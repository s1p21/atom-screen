import { palette } from '../tokens/colors';
import { glow } from '../tokens/effects';
import { spacing } from '../tokens/spacing';
import { fontFamilyFallback, fontSize } from '../tokens/typography';
import type { ThemeConfig } from '../types';

/** 赛博朋克：霓虹青 + 品红高对比，适合科幻感监控大屏。 */
export const cyberTheme: ThemeConfig = {
  name: 'cyber',
  displayName: 'Cyber',
  colors: {
    primary: '#00FFE7',
    secondary: palette.magenta,
    success: '#00FFA3',
    warning: '#FFB13E',
    danger: palette.red,
    background: palette.nightBlack,
    panel: palette.cyberPanel,
    border: 'rgba(0, 255, 231, 0.35)',
    text: palette.white,
    textSecondary: '#7A8CA6',
    textDisabled: 'rgba(122, 140, 166, 0.4)',
  },
  typography: {
    fontFamily: fontFamilyFallback,
    fontSizeBase: fontSize.base,
    fontSizeLg: fontSize.lg,
    fontSizeXl: fontSize.xl,
  },
  spacing: { ...spacing },
  effects: {
    glow: glow('#00FFE7', 16, 0.6),
    panelShadow: '0 0 32px rgba(0, 255, 231, 0.12)',
  },
  chartPalette: [
    '#00FFE7',
    palette.magenta,
    palette.purple,
    '#FFB13E',
    '#00FFA3',
    palette.sky,
    palette.red,
    '#7A8CA6',
  ],
  chart: {
    textColor: palette.white,
    textSecondaryColor: '#7A8CA6',
    borderColor: 'rgba(0, 255, 231, 0.25)',
    tooltipBackground: 'rgba(10, 15, 30, 0.94)',
  },
};
