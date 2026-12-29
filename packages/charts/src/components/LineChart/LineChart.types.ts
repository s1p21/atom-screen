import type { BaseComponentProps } from '@atom-screen/core';
import type { ThemeDefinition } from '@atom-screen/core';
import type { ChartData } from '../../types';

export interface LineChartProps extends BaseComponentProps {
  data: ChartData;
  /** x 轴（类目）字段名 */
  xField: string;
  /** 数值字段名；传入数组时按字段拆分为多系列 */
  yField: string | string[];
  /** 系列名（单系列时生效） */
  seriesName?: string;
  /** 平滑曲线，默认 true */
  smooth?: boolean;
  /** 阶梯折线（数据按阶梯跃迁），默认 false */
  step?: boolean;
  /** 标记最大值 / 最小值（警戒极值），默认 false */
  showExtremes?: boolean;
  /** 是否填充面积（渐变淡出），默认 false */
  area?: boolean;
  /** 容器高度，默认撑满父容器 */
  height?: number | string;
  /** 是否开启动画，默认 true */
  animation?: boolean;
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
