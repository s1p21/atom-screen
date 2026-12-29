import { useMemo, type CSSProperties } from 'react';
// echarts 按需注册：仅引入漏斗图所需模块，保持 tree-shaking
import { FunnelChart as EChartsFunnelChart } from 'echarts/charts';
import { TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { use } from 'echarts/core';
import type { EChartsType } from 'echarts/core';
import { cx } from '@atom-screen/core';
import { useChart } from '../../hooks/useChart';
import { resolveChartColors, useChartTheme } from '../../hooks/useChartTheme';
import { buildFunnelOption } from './buildFunnelOption';
import type { FunnelChartProps } from './FunnelChart.types';
import styles from '../BarChart/BarChart.module.css';

// eslint-disable-next-line react-hooks/rules-of-hooks -- echarts 的 use() 是模块注册函数，并非 React Hook
use([EChartsFunnelChart, TooltipComponent, CanvasRenderer]);

/** 漏斗图：转化/流转分析（从大到小自动排序），扇区按主题色板自动着色。 */
export function FunnelChart({
  data,
  nameField = 'name',
  valueField = 'value',
  order = 'descending',
  height,
  animation = true,
  theme,
  className,
  style,
}: FunnelChartProps) {
  const contextColors = useChartTheme();
  const colors = useMemo(
    () => (theme ? resolveChartColors(theme) : contextColors),
    [theme, contextColors],
  );

  const option = useMemo(
    () =>
      buildFunnelOption({
        data,
        nameField,
        valueField,
        order,
        animation,
        colors,
      }),
    [data, nameField, valueField, order, animation, colors],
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
