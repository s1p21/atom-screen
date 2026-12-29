// 图表组件
export { BarChart, buildBarOption } from './components/BarChart';
export type { BarChartProps } from './components/BarChart/BarChart.types';
export type { BarChartOption } from './components/BarChart/buildBarOption';
export { FunnelChart, buildFunnelOption } from './components/FunnelChart';
export type { FunnelChartProps } from './components/FunnelChart/FunnelChart.types';
export type { FunnelChartOption } from './components/FunnelChart/buildFunnelOption';
export { LineChart, buildLineOption } from './components/LineChart';
export type { LineChartProps } from './components/LineChart/LineChart.types';
export type { LineChartOption } from './components/LineChart/buildLineOption';
export { PieChart, buildPieOption } from './components/PieChart';
export type { PieChartProps } from './components/PieChart/PieChart.types';
export type { PieChartOption } from './components/PieChart/buildPieOption';
export { RadarChart, buildRadarOption } from './components/RadarChart';
export type {
  RadarChartProps,
  RadarIndicator,
  RadarSeriesItem,
} from './components/RadarChart/RadarChart.types';
export type { RadarChartOption } from './components/RadarChart/buildRadarOption';
export { GaugeChart, buildGaugeOption } from './components/GaugeChart';
export type { GaugeChartProps } from './components/GaugeChart/GaugeChart.types';
export type { GaugeChartOption } from './components/GaugeChart/buildGaugeOption';

// 图表生命周期与适配层（用于接入新图表或新引擎）
export { useChart } from './hooks/useChart';
export { useChartTheme, resolveChartColors, FALLBACK_CHART_COLORS } from './hooks/useChartTheme';
export { echartsAdapter } from './engine/EChartsAdapter';
export type { ChartAdapter, ChartInitOptions, ChartOption } from './engine/ChartAdapter';
export type { ChartData, ChartThemeColors, DataRecord } from './types';
