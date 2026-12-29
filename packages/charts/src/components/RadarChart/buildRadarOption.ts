import type { RadarSeriesOption } from 'echarts/charts';
import type { LegendComponentOption, RadarComponentOption, TooltipComponentOption } from 'echarts/components';
import type { ComposeOption } from 'echarts/core';
import type { ChartThemeColors } from '../../types';

export type RadarChartOption = ComposeOption<
  RadarSeriesOption | RadarComponentOption | TooltipComponentOption | LegendComponentOption
>;

export interface RadarOptionConfig {
  indicators: Array<{ name: string; max: number }>;
  series: Array<{ name: string; values: number[] }>;
  area: boolean;
  animation: boolean;
  colors: ChartThemeColors;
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

/** 由统一 Props 组装雷达图 Option，与具体 React 组件解耦，便于复用与测试。 */
export function buildRadarOption({
  indicators,
  series,
  area,
  animation,
  colors,
}: RadarOptionConfig): RadarChartOption {
  const isMulti = series.length > 1;

  return {
    animation,
    tooltip: {
      backgroundColor: colors.tooltipBackground,
      borderColor: colors.borderColor,
      textStyle: { color: colors.textColor },
    },
    legend: isMulti
      ? { top: 4, textStyle: { color: colors.textSecondaryColor }, icon: 'circle' }
      : undefined,
    radar: {
      indicator: indicators.map((item) => ({ name: item.name, max: item.max })),
      radius: '66%',
      center: ['50%', '54%'],
      axisName: { color: colors.textSecondaryColor },
      axisLine: { lineStyle: { color: colors.borderColor } },
      splitLine: { lineStyle: { color: colors.borderColor } },
      splitArea: { show: false },
    },
    series: [
      {
        type: 'radar',
        data: series.map((item, index) => {
          const color = colors.palette[index % colors.palette.length];
          return {
            name: item.name,
            value: item.values,
            symbol: 'circle',
            symbolSize: 4,
            lineStyle: { width: 2, color },
            itemStyle: { color },
            areaStyle: area ? { color: withAlpha(color, 0.18) } : undefined,
          };
        }),
      },
    ],
  };
}
