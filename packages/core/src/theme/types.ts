/**
 * 运行时主题的最小结构：core 不绑定任何具体主题包，
 * 满足该结构的对象即可直接传入 `<Screen theme={...}>`。
 * `@atom-screen/themes` 的预设经 toThemeDefinition 转换后与此结构兼容。
 */
export interface ThemeDefinition {
  name: string;
  displayName?: string;
  /** CSS 自定义属性映射，应用到 Screen 画布根节点，如 { '--as-color-primary': '#00E5FF' } */
  variables: Record<string, string>;
  /** 图表系列色板，图表适配层按顺序取色 */
  palette?: string[];
  /** 图表补充配色（坐标轴文字、分割线、Tooltip 等） */
  chart?: {
    textColor?: string;
    textSecondaryColor?: string;
    borderColor?: string;
    tooltipBackground?: string;
  };
}
