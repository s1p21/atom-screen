import type { FunnelSeriesOption } from 'echarts/charts';
import type { LegendComponentOption, TooltipComponentOption } from 'echarts/components';
import type { ComposeOption } from 'echarts/core';
import type { ChartData, ChartThemeColors } from '../../types';

export type FunnelChartOption = ComposeOption<
  FunnelSeriesOption | TooltipComponentOption | LegendComponentOption
>;

export interface FunnelOptionConfig {
  data: ChartData;
  nameField: string;
  valueField: string;
  order: 'descending' | 'ascending';
  animation: boolean;
  colors: ChartThemeColors;
}

/** 由统一 Props 组装漏斗图 Option，与具体 React 组件解耦，便于复用与测试。 */
export function buildFunnelOption({
  data,
  nameField,
  valueField,
  order,
  animation,
  colors,
}: FunnelOptionConfig): FunnelChartOption {
  const entries = data.map((item, index) => ({
    name: String(item[nameField] ?? ''),
    value: Number(item[valueField] ?? 0),
    itemStyle: { color: colors.palette[index % colors.palette.length] },
  }));

  return {
    animation,
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}',
      backgroundColor: colors.tooltipBackground,
      borderColor: colors.borderColor,
      textStyle: { color: colors.textColor },
    },
    series: [
      {
        type: 'funnel',
        sort: order,
        left: '8%',
        right: '8%',
        top: 12,
        bottom: 12,
        minSize: '24%',
        gap: 4,
        label: {
          position: 'inside',
          color: colors.textColor,
          formatter: '{b}  {c}',
        },
        itemStyle: {
          borderColor: colors.tooltipBackground,
          borderWidth: 2,
        },
        emphasis: { label: { fontSize: 16 } },
        data: entries,
      },
    ],
  };
}
