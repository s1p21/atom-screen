import type { BaseComponentProps } from '@atom-screen/core';
import type { ThemeDefinition } from '@atom-screen/core';
import type { ChartData } from '../../types';

export interface PieChartProps extends BaseComponentProps {
  data: ChartData;
  /** 名称字段名，默认 'name' */
  nameField?: string;
  /** 数值字段名，默认 'value' */
  valueField?: string;
  /** 环形图（内径镂空），默认 true；false 时为实心饼图 */
  ring?: boolean;
  /** 南丁格尔玫瑰图（半径/面积随数值变化），默认 false */
  rose?: boolean;
  /** 半径（百分比或 [内径, 外径]），默认 ['55%', '82%'] */
  radius?: string | [string, string];
  /** 是否显示图例，默认 true */
  showLegend?: boolean;
  /** 容器高度，默认撑满父容器 */
  height?: number | string;
  /** 是否开启动画，默认 true */
  animation?: boolean;
  /** 覆盖当前主题上下文，单独指定该图表主题 */
  theme?: ThemeDefinition;
  /** 数据项点击回调 */
  onDataClick?: (params: { name: string; value: number; dataIndex: number }) => void;
}
