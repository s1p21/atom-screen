import type { BaseComponentProps } from '@atom-screen/core';
import type { ThemeDefinition } from '@atom-screen/core';

export interface GaugeChartProps extends BaseComponentProps {
  /** 当前数值 */
  value: number;
  /** 量程上限，默认 100 */
  max?: number;
  /** 指标名称，显示在数值下方 */
  name?: string;
  /** 数值单位 */
  unit?: string;
  /** 小数位数，默认 0 */
  precision?: number;
  /** 容器高度，默认撑满父容器 */
  height?: number | string;
  /** 是否开启动画，默认 true */
  animation?: boolean;
  /** 覆盖当前主题上下文，单独指定该图表主题 */
  theme?: ThemeDefinition;
}
