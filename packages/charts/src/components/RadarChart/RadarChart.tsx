import { useMemo, type CSSProperties } from 'react';
// echarts 按需注册：仅引入雷达图所需模块，保持 tree-shaking
import { RadarChart as EChartsRadarChart } from 'echarts/charts';
import { LegendComponent, RadarComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { use } from 'echarts/core';
import type { EChartsType } from 'echarts/core';
import { cx } from '@atom-screen/core';
import { useChart } from '../../hooks/useChart';
import { resolveChartColors, useChartTheme } from '../../hooks/useChartTheme';
import { buildRadarOption } from './buildRadarOption';
import type { RadarChartProps } from './RadarChart.types';
import styles from '../BarChart/BarChart.module.css';

// eslint-disable-next-line react-hooks/rules-of-hooks -- echarts 的 use() 是模块注册函数，并非 React Hook
use([EChartsRadarChart, RadarComponent, LegendComponent, TooltipComponent, CanvasRenderer]);

/** 雷达图：多维对比（能力/指标评估），支持单多系列与半透明面积填充。 */
export function RadarChart({
  indicators,
  series,
  area = true,
  height,
  animation = true,
  theme,
  className,
  style,
}: RadarChartProps) {
  const contextColors = useChartTheme();
  const colors = useMemo(
    () => (theme ? resolveChartColors(theme) : contextColors),
    [theme, contextColors],
  );

  const option = useMemo(
    () => buildRadarOption({ indicators, series, area, animation, colors }),
    [indicators, series, area, animation, colors],
  );

  const { containerRef } = useChart<EChartsType>(option);

  return (
    <div
      ref={containerRef}
      className={cx(styles.container, className)}
      style={{ height, ...style } as CSSProperties}
    />
  );
}
