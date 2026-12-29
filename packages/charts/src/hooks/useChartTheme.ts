import { useMemo } from 'react';
import { useTheme } from '@atom-screen/core';
import type { ThemeDefinition } from '@atom-screen/core';
import type { ChartThemeColors } from '../types';

/** 内置兜底配色：与 core 默认主题一致，保证脱离主题上下文时图表仍可用。 */
export const FALLBACK_CHART_COLORS: ChartThemeColors = {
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
  textColor: '#FFFFFF',
  textSecondaryColor: '#8BA7C7',
  borderColor: 'rgba(139, 167, 199, 0.25)',
  tooltipBackground: 'rgba(6, 21, 47, 0.92)',
};

/** 将主题定义解析为图表配色，缺失字段逐项回落默认值。 */
export function resolveChartColors(theme: ThemeDefinition): ChartThemeColors {
  return {
    palette: theme.palette ?? FALLBACK_CHART_COLORS.palette,
    textColor: theme.chart?.textColor ?? FALLBACK_CHART_COLORS.textColor,
    textSecondaryColor: theme.chart?.textSecondaryColor ?? FALLBACK_CHART_COLORS.textSecondaryColor,
    borderColor: theme.chart?.borderColor ?? FALLBACK_CHART_COLORS.borderColor,
    tooltipBackground: theme.chart?.tooltipBackground ?? FALLBACK_CHART_COLORS.tooltipBackground,
  };
}

/** 读取当前主题的图表配色；脱离 Screen / ThemeProvider 时使用兜底配色，组件可独立使用。 */
export function useChartTheme(): ChartThemeColors {
  const { theme } = useTheme();
  return useMemo(() => resolveChartColors(theme), [theme]);
}
