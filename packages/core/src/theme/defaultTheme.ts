import type { ThemeDefinition } from './types';

/**
 * 内置默认主题（深色科技风）。
 * 保证脱离 @atom-screen/themes 时组件也有合理视觉；
 * 数值与 themes 包的 dark 预设保持一致。
 */
export const defaultTheme: ThemeDefinition = {
  name: 'default',
  displayName: 'Dark Default',
  variables: {
    '--as-color-primary': '#00E5FF',
    '--as-color-secondary': '#36CFC9',
    '--as-color-success': '#52C41A',
    '--as-color-warning': '#F5A623',
    '--as-color-danger': '#FF4D4F',
    '--as-color-background': '#06152F',
    '--as-color-panel': '#0B2345',
    '--as-color-border': '#1E4E7A',
    '--as-color-text': '#FFFFFF',
    '--as-color-text-secondary': '#8BA7C7',
    '--as-font-family': "'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif",
    '--as-effect-glow': '0 0 12px rgba(0, 229, 255, 0.5)',
  },
  palette: [
    '#00E5FF',
    '#36CFC9',
    '#2F7CF6',
    '#7B61FF',
    '#F5A623',
    '#52C41A',
    '#FF4D4F',
    '#8BA7C7',
  ],
  chart: {
    textColor: '#FFFFFF',
    textSecondaryColor: '#8BA7C7',
    borderColor: 'rgba(139, 167, 199, 0.25)',
    tooltipBackground: 'rgba(6, 21, 47, 0.92)',
  },
};
