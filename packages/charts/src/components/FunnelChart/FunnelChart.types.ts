import type { BaseComponentProps } from '@atom-screen/core';
import type { ThemeDefinition } from '@atom-screen/core';
import type { ChartData } from '../../types';

export interface FunnelChartProps extends BaseComponentProps {
  data: ChartData;
  /** 名称字段名，默认 'name' */
  nameField?: string;
  /** 数值字段名，默认 'value' */
  valueField?: string;
  /** 漏斗排序方向，默认 descending（从大到小） */
  order?: 'descending' | 'ascending';
  /** 容器高度，默认撑满父容器 */
  height?: number | string;
  /** 是否开启动画，默认 true */
  animation?: boolean;
  /** 覆盖当前主题上下文，单独指定该图表主题 */
  theme?: ThemeDefinition;
}
