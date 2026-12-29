import { palette } from '../tokens/colors';
import { glow } from '../tokens/effects';
import { spacing } from '../tokens/spacing';
import { fontFamilyFallback, fontSize } from '../tokens/typography';
import type { ThemeConfig } from '../types';

/** 经典深蓝：政务/企业数据驾驶舱常用配色。 */
export const blueTheme: ThemeConfig = {
  name: 'blue',
  displayName: 'Blue',
  colors: {
    primary: palette.sky,
    secondary: '#6FD5FF',
    success: '#3ED598',
    warning: '#FFC53E',
    danger: '#FF6B6B',
    background: palette.deepOcean,
    panel: palette.oceanPanel,
    border: 'rgba(77, 168, 255, 0.35)',
    text: palette.white,
    textSecondary: '#9DB8DF',
    textDisabled: 'rgba(157, 184, 223, 0.4)',
  },
  typography: {
    fontFamily: fontFamilyFallback,
    fontSizeBase: fontSize.base,
    fontSizeLg: fontSize.lg,
    fontSizeXl: fontSize.xl,
  },
  spacing: { ...spacing },
  effects: {
    glow: glow(palette.sky),
    panelShadow: '0 4px 28px rgba(2, 16, 46, 0.5)',
  },
  chartPalette: [
    palette.sky,
    '#6FD5FF',
    '#3ED598',
    '#FFC53E',
    palette.blue,
    '#FF6B6B',
    palette.purple,
    '#9DB8DF',
  ],
  chart: {
    textColor: palette.white,
    textSecondaryColor: '#9DB8DF',
    borderColor: 'rgba(157, 184, 223, 0.25)',
    tooltipBackground: 'rgba(4, 28, 76, 0.94)',
  },
};
