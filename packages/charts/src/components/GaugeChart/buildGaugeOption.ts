import type { GaugeSeriesOption } from 'echarts/charts';
import type { ComposeOption } from 'echarts/core';
import type { ChartThemeColors } from '../../types';

export type GaugeChartOption = ComposeOption<GaugeSeriesOption>;

export interface GaugeOptionConfig {
  value: number;
  max: number;
  name?: string;
  unit?: string;
  precision: number;
  animation: boolean;
  colors: ChartThemeColors;
}

/** 由统一 Props 组装仪表盘 Option（进度环风格，无指针），便于复用与测试。 */
export function buildGaugeOption({
  value,
  max,
  name,
  unit,
  precision,
  animation,
  colors,
}: GaugeOptionConfig): GaugeChartOption {
  const bounded = Number.isFinite(value) ? Math.min(Math.max(value, 0), max) : 0;
  const primary = colors.palette[0] ?? colors.textColor;

  return {
    animation,
    series: [
      {
        type: 'gauge',
        startAngle: 225,
        endAngle: -45,
        min: 0,
        max,
        radius: '92%',
        center: ['50%', '58%'],
        progress: {
          show: true,
          width: 12,
          roundCap: true,
          itemStyle: { color: primary },
        },
        axisLine: {
          roundCap: true,
          lineStyle: { width: 12, color: [[1, colors.borderColor]] },
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        pointer: { show: false },
        title: {
          show: name != null,
          offsetCenter: [0, '38%'],
          color: colors.textSecondaryColor,
          fontSize: 13,
        },
        detail: {
          offsetCenter: [0, '8%'],
          color: colors.textColor,
          fontSize: 28,
          fontWeight: 600,
          formatter: unit
            ? `{value|${bounded.toFixed(precision)}}{unit|${unit}}`
            : bounded.toFixed(precision),
          rich: {
            value: { color: colors.textColor, fontSize: 28, fontWeight: 600 },
            unit: { color: colors.textSecondaryColor, fontSize: 13, padding: [0, 0, 0, 4] },
          },
        },
        data: [{ value: bounded, name: name ?? '' }],
      },
    ],
  };
}
