/** 语义颜色：主题预设与业务主题都基于这组语义字段定义。 */
export interface ThemeColors {
  /** 主色：强调、高亮、装饰线条 */
  primary: string;
  /** 辅助色 */
  secondary: string;
  success: string;
  warning: string;
  danger: string;
  /** 画布背景 */
  background: string;
  /** 面板背景 */
  panel: string;
  /** 边框 */
  border: string;
  /** 主文字 */
  text: string;
  /** 次级文字 */
  textSecondary: string;
  /** 禁用文字（可选） */
  textDisabled?: string;
}

export interface ThemeTypography {
  fontFamily: string;
  /** 数字展示字体（可选，如 DIN / Bender） */
  fontFamilyNumeric?: string;
  fontSizeBase: string;
  fontSizeLg: string;
  fontSizeXl: string;
}

export interface ThemeSpacing {
  /** 单位 px */
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export interface ThemeEffects {
  /** 发光效果，用于强调元素与装饰 */
  glow: string;
  /** 面板阴影 */
  panelShadow: string;
}

/** 图表补充配色：由图表适配层消费，不直接写入 CSS。 */
export interface ThemeChartColors {
  textColor: string;
  textSecondaryColor: string;
  borderColor: string;
  tooltipBackground: string;
}

/**
 * 完整主题配置（Design Tokens）。
 * 通过 themeToVariables 映射为 `--as-*` CSS 变量，
 * 通过 toThemeDefinition 转换为 @atom-screen/core 可直接消费的结构。
 */
export interface ThemeConfig {
  name: string;
  displayName?: string;
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing?: ThemeSpacing;
  effects: ThemeEffects;
  /** 图表系列色板（按顺序取色） */
  chartPalette: string[];
  chart?: ThemeChartColors;
}

/**
 * 运行时主题定义：@atom-screen/core（Screen / 图表）消费的最小结构。
 * 与 core 内部的 ThemeDefinition 结构兼容，可整体传入 `<Screen theme={...}>`。
 */
export interface ThemeDefinition {
  name: string;
  displayName?: string;
  /** CSS 自定义属性映射，如 { '--as-color-primary': '#00E5FF' } */
  variables: Record<string, string>;
  /** 图表系列色板 */
  palette?: string[];
  chart?: ThemeChartColors;
}
