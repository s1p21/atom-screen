import { useMemo, type CSSProperties } from 'react';
// echarts 按需注册：仅引入仪表盘所需模块，保持 tree-shaking
import { GaugeChart as EChartsGaugeChart } from 'echarts/charts';
import { CanvasRenderer } from 'echarts/renderers';
import { use } from 'echarts/core';
import type { EChartsType } from 'echarts/core';
import { cx } from '@atom-screen/core';
import { useChart } from '../../hooks/useChart';
import { resolveChartColors, useChartTheme } from '../../hooks/useChartTheme';
import { buildGaugeOption } from './buildGaugeOption';
import type { GaugeChartProps } from './GaugeChart.types';
import styles from '../BarChart/BarChart.module.css';

// eslint-disable-next-line react-hooks/rules-of-hooks -- echarts 的 use() 是模块注册函数，并非 React Hook
use([EChartsGaugeChart, CanvasRenderer]);

/** 仪表盘：进度环风格（无指针），用于单指标健康度/负载/完成率展示。 */
export function GaugeChart({
  value,
  max = 100,
  name,
  unit,
  precision = 0,
  height,
  animation = true,
  theme,
  className,
  style,
}: GaugeChartProps) {
  const contextColors = useChartTheme();
  const colors = useMemo(
    () => (theme ? resolveChartColors(theme) : contextColors),
    [theme, contextColors],
  );

  const option = useMemo(
    () => buildGaugeOption({ value, max, name, unit, precision, animation, colors }),
    [value, max, name, unit, precision, animation, colors],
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
