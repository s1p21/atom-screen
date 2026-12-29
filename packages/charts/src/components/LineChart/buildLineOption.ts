import type { LineSeriesOption } from 'echarts/charts';
import type {
  GridComponentOption,
  LegendComponentOption,
  TooltipComponentOption,
} from 'echarts/components';
import type { ComposeOption } from 'echarts/core';
import type { ChartData, ChartThemeColors } from '../../types';

export type LineChartOption = ComposeOption<
  LineSeriesOption | GridComponentOption | TooltipComponentOption | LegendComponentOption
>;

export interface LineOptionConfig {
  data: ChartData;
  xField: string;
  yFields: string[];
  seriesName?: string;
  smooth: boolean;
  /** 阶梯折线，默认 false */
  step?: boolean;
  /** 标记最大值/最小值，默认 false */
  showExtremes?: boolean;
  area: boolean;
  animation: boolean;
  colors: ChartThemeColors;
}

/** 由统一 Props 组装折线图 Option，与具体 React 组件解耦，便于复用与测试。 */
export function buildLineOption({
  data,
  xField,
  yFields,
  seriesName,
  smooth,
  step = false,
  showExtremes = false,
  area,
  animation,
  colors,
}: LineOptionConfig): LineChartOption {
  const categories = data.map((item) => String(item[xField] ?? ''));
  const isMulti = yFields.length > 1;

  return {
    animation,
    grid: { top: isMulti ? 36 : 24, right: 16, bottom: 8, left: 8, containLabel: true },
    tooltip: {
      trigger: 'axis',
      backgroundColor: colors.tooltipBackground,
      borderColor: colors.borderColor,
      textStyle: { color: colors.textColor },
    },
    legend: isMulti ? { top: 4, textStyle: { color: colors.textSecondaryColor } } : undefined,
    xAxis: {
      type: 'category',
      data: categories,
      boundaryGap: false,
      axisTick: { show: false },
      axisLine: { lineStyle: { color: colors.borderColor } },
      axisLabel: { color: colors.textSecondaryColor },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: colors.textSecondaryColor },
      splitLine: { lineStyle: { color: colors.borderColor } },
    },
    series: yFields.map((field, index) => {
      const color = colors.palette[index % colors.palette.length];
      return {
        name: isMulti ? String(field) : seriesName,
        type: 'line',
        data: data.map((item) => toNumber(item[field])),
        smooth,
        step: step ? 'middle' : undefined,
        showSymbol: false,
        lineStyle: { width: 2, color },
        itemStyle: { color },
        markPoint: showExtremes
          ? {
              data: [
                { type: 'max', name: '最大值' },
                { type: 'min', name: '最小值' },
              ],
              label: { color: colors.textColor },
            }
          : undefined,
        // 纯对象形式的线性渐变：面积淡出，不引入 echarts.graphic 运行时
        areaStyle: area
          ? {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: withAlpha(color, 0.35) },
                  { offset: 1, color: withAlpha(color, 0.02) },
                ],
              },
            }
          : undefined,
      };
    }),
  };
}

/** 数值容错：无法转为有限数字时回落 0。 */
function toNumber(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function withAlpha(color: string, alpha: number): string {
  if (/^#[0-9a-f]{6}$/i.test(color)) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return color;
}
