import type { BarSeriesOption } from 'echarts/charts';
import type {
  GridComponentOption,
  LegendComponentOption,
  TooltipComponentOption,
} from 'echarts/components';
import type { ComposeOption } from 'echarts/core';
import type { ChartThemeColors, ChartData } from '../../types';

export type BarChartOption = ComposeOption<
  BarSeriesOption | GridComponentOption | TooltipComponentOption | LegendComponentOption
>;

export interface BarOptionConfig {
  data: ChartData;
  xField: string;
  yFields: string[];
  seriesName?: string;
  animation: boolean;
  barMaxWidth: number;
  radius: number;
  /** 横向条形模式，默认 false */
  horizontal?: boolean;
  colors: ChartThemeColors;
}

/** 数值容错：无法转为有限数字时回落 0。 */
function toNumber(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

/** 由统一 Props 组装 ECharts Option，与具体 React 组件解耦，便于复用与测试。 */
export function buildBarOption({
  data,
  xField,
  yFields,
  seriesName,
  animation,
  barMaxWidth,
  radius,
  horizontal = false,
  colors,
}: BarOptionConfig): BarChartOption {
  const categories = data.map((item) => String(item[xField] ?? ''));
  const isMulti = yFields.length > 1;

  // 横向模式：类目轴与数值轴互换，圆角转向条形生长方向
  const categoryAxis = {
    type: 'category' as const,
    data: categories,
    axisTick: { show: false },
    axisLine: { lineStyle: { color: colors.borderColor } },
    axisLabel: { color: colors.textSecondaryColor },
  };
  const valueAxis = {
    type: 'value' as const,
    axisLabel: { color: colors.textSecondaryColor },
    splitLine: { lineStyle: { color: colors.borderColor } },
  };

  return {
    animation,
    grid: {
      top: isMulti ? 36 : 20,
      right: horizontal ? 28 : 16,
      bottom: 8,
      left: horizontal ? 8 : 8,
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: colors.tooltipBackground,
      borderColor: colors.borderColor,
      textStyle: { color: colors.textColor },
    },
    legend: isMulti ? { top: 4, textStyle: { color: colors.textSecondaryColor } } : undefined,
    xAxis: horizontal ? valueAxis : categoryAxis,
    yAxis: horizontal
      ? { ...categoryAxis, inverse: true }
      : valueAxis,
    series: yFields.map((field, index) => ({
      name: isMulti ? String(field) : seriesName,
      type: 'bar',
      data: data.map((item) => toNumber(item[field])),
      barMaxWidth,
      itemStyle: {
        color: colors.palette[index % colors.palette.length],
        borderRadius: horizontal ? [0, radius, radius, 0] : [radius, radius, 0, 0],
      },
    })),
  };
}
