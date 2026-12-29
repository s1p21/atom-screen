import type { BaseComponentProps } from '@atom-screen/core';
import type { ThemeDefinition } from '@atom-screen/core';
import type { ChartData } from '../../types';

export interface BarChartProps extends BaseComponentProps {
  data: ChartData;
  /** x 轴（类目）字段名 */
  xField: string;
  /** 数值字段名；传入数组时按字段拆分为多系列 */
  yField: string | string[];
  /** 系列名（单系列时生效） */
  seriesName?: string;
  /** 容器高度，默认撑满父容器 */
  height?: number | string;
  /** 是否开启动画，默认 true */
  animation?: boolean;
  /** 柱条最大宽度（px），默认 32 */
  barMaxWidth?: number;
  /** 柱条圆角（px），默认 4 */
  radius?: number;
  /** 横向条形模式（排名/条形图场景），默认 false */
  horizontal?: boolean;
  /** 覆盖当前主题上下文，单独指定该图表主题 */
  theme?: ThemeDefinition;
  /** 数据项点击回调 */
  onDataClick?: (params: {
    name: string;
    value: number;
    seriesName?: string;
    dataIndex: number;
  }) => void;
}
