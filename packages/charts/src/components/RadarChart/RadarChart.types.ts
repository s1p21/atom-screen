import type { BaseComponentProps } from '@atom-screen/core';
import type { ThemeDefinition } from '@atom-screen/core';

export interface RadarIndicator {
  /** 维度名称 */
  name: string;
  /** 该维度上限 */
  max: number;
}

export interface RadarSeriesItem {
  /** 系列名（图例展示） */
  name: string;
  /** 各维度取值，顺序与 indicators 对应 */
  values: number[];
}

export interface RadarChartProps extends BaseComponentProps {
  /** 雷达维度定义 */
  indicators: RadarIndicator[];
  /** 对比系列（单/多系列） */
  series: RadarSeriesItem[];
  /** 是否半透明填充，默认 true */
  area?: boolean;
  /** 容器高度，默认撑满父容器 */
  height?: number | string;
  /** 是否开启动画，默认 true */
  animation?: boolean;
  /** 覆盖当前主题上下文，单独指定该图表主题 */
  theme?: ThemeDefinition;
}
