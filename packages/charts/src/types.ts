export type DataRecord = Record<string, unknown>;

/** 通用图表数据：对象数组，字段名由组件 Props 指定。 */
export type ChartData = DataRecord[];

/** 从当前主题解析出的图表配色。 */
export interface ChartThemeColors {
  /** 系列色板，按顺序取色 */
  palette: string[];
  textColor: string;
  textSecondaryColor: string;
  borderColor: string;
  tooltipBackground: string;
}
