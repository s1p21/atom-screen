import type { PieSeriesOption } from 'echarts/charts';
import type { LegendComponentOption, TooltipComponentOption } from 'echarts/components';
import type { ComposeOption } from 'echarts/core';
import type { ChartData, ChartThemeColors } from '../../types';

export type PieChartOption = ComposeOption<
  PieSeriesOption | TooltipComponentOption | LegendComponentOption
>;

export interface PieOptionConfig {
  data: ChartData;
  nameField: string;
  valueField: string;
  radius: [string, string];
  rose?: boolean;
  showLegend: boolean;
  animation: boolean;
  colors: ChartThemeColors;
}

/** 由统一 Props 组装饼图/环形图 Option，与具体 React 组件解耦，便于复用与测试。 */
export function buildPieOption({
  data,
  nameField,
  valueField,
  radius,
  rose,
  showLegend,
  animation,
  colors,
}: PieOptionConfig): PieChartOption {
  const seriesData = data.map((item, index) => ({
    name: String(item[nameField] ?? ''),
    value: Number(item[valueField] ?? 0),
    itemStyle: { color: colors.palette[index % colors.palette.length] },
  }));

  return {
    animation,
    tooltip: {
      trigger: 'item',
      backgroundColor: colors.tooltipBackground,
      borderColor: colors.borderColor,
      textStyle: { color: colors.textColor },
    },
    legend: showLegend
      ? {
          bottom: 0,
          textStyle: { color: colors.textSecondaryColor },
          icon: 'circle',
        }
      : undefined,
    series: [
      {
        type: 'pie',
        radius,
        roseType: rose ? 'radius' : undefined,
        center: ['50%', '46%'],
        data: seriesData,
        // 扇区间隙用背景色描边
        itemStyle: { borderColor: colors.tooltipBackground, borderWidth: 2 },
        label: { color: colors.textSecondaryColor },
        labelLine: { lineStyle: { color: colors.borderColor } },
        emphasis: { scaleSize: 6 },
      },
    ],
  };
}
