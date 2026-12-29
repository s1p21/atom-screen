import type { ThemeChartColors, ThemeConfig, ThemeDefinition } from './types';

/** 所有主题变量统一使用 `--as-` 前缀（AtomScreen），避免污染宿主页面。 */
export function themeToVariables(theme: ThemeConfig): Record<string, string> {
  const { colors, typography, spacing, effects, chart } = theme;
  return {
    '--as-color-primary': colors.primary,
    '--as-color-secondary': colors.secondary,
    '--as-color-success': colors.success,
    '--as-color-warning': colors.warning,
    '--as-color-danger': colors.danger,
    '--as-color-background': colors.background,
    '--as-color-panel': colors.panel,
    '--as-color-border': colors.border,
    '--as-color-text': colors.text,
    '--as-color-text-secondary': colors.textSecondary,
    ...(colors.textDisabled ? { '--as-color-text-disabled': colors.textDisabled } : {}),
    '--as-font-family': typography.fontFamily,
    ...(typography.fontFamilyNumeric
      ? { '--as-font-family-numeric': typography.fontFamilyNumeric }
      : {}),
    '--as-font-size-base': typography.fontSizeBase,
    '--as-font-size-lg': typography.fontSizeLg,
    '--as-font-size-xl': typography.fontSizeXl,
    ...(spacing
      ? {
          '--as-spacing-xs': `${spacing.xs}px`,
          '--as-spacing-sm': `${spacing.sm}px`,
          '--as-spacing-md': `${spacing.md}px`,
          '--as-spacing-lg': `${spacing.lg}px`,
          '--as-spacing-xl': `${spacing.xl}px`,
        }
      : {}),
    '--as-effect-glow': effects.glow,
    '--as-effect-panel-shadow': effects.panelShadow,
    ...chartToVariables(chart),
  };
}

function chartToVariables(chart?: ThemeChartColors): Record<string, string> {
  if (!chart) return {};
  return {
    '--as-chart-text': chart.textColor,
    '--as-chart-text-secondary': chart.textSecondaryColor,
    '--as-chart-border': chart.borderColor,
    '--as-chart-tooltip-background': chart.tooltipBackground,
  };
}

/**
 * 将 ThemeConfig 转换为 @atom-screen/core 消费的最小主题结构。
 * 转换后的对象可直接传入 `<Screen theme={...}>`，也可通过
 * core 的 registerThemes 注册后按名称使用。
 */
export function toThemeDefinition(theme: ThemeConfig): ThemeDefinition {
  return {
    name: theme.name,
    displayName: theme.displayName,
    variables: themeToVariables(theme),
    palette: theme.chartPalette,
    chart: theme.chart,
  };
}
