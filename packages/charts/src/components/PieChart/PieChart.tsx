import { useEffect, useMemo, type CSSProperties } from 'react';
// echarts 按需注册：仅引入饼图所需模块，保持 tree-shaking
import { PieChart as EChartsPieChart } from 'echarts/charts';
import { LegendComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { use } from 'echarts/core';
import type { EChartsType } from 'echarts/core';
import { cx } from '@atom-screen/core';
import { useChart } from '../../hooks/useChart';
import { resolveChartColors, useChartTheme } from '../../hooks/useChartTheme';
import { buildPieOption } from './buildPieOption';
import type { PieChartProps } from './PieChart.types';
import styles from '../BarChart/BarChart.module.css';

// eslint-disable-next-line react-hooks/rules-of-hooks -- echarts 的 use() 是模块注册函数，并非 React Hook
use([EChartsPieChart, LegendComponent, TooltipComponent, CanvasRenderer]);

/** 饼图/环形图：默认环形展示，支持南丁格尔玫瑰模式，扇区按主题色板自动着色。 */
export function PieChart({
  data,
  nameField = 'name',
  valueField = 'value',
  ring = true,
  rose = false,
  radius,
  showLegend = true,
  height,
  animation = true,
  theme,
  onDataClick,
  className,
  style,
}: PieChartProps) {
  const contextColors = useChartTheme();
  const colors = useMemo(
    () => (theme ? resolveChartColors(theme) : contextColors),
    [theme, contextColors],
  );

  const resolvedRadius = useMemo<[string, string]>(() => {
    if (radius != null) {
      return Array.isArray(radius) ? radius : ['0%', radius];
    }
    return ring ? ['55%', '82%'] : ['0%', '82%'];
  }, [radius, ring]);

  const option = useMemo(
    () =>
      buildPieOption({
        data,
        nameField,
        valueField,
        radius: resolvedRadius,
        rose,
        showLegend,
        animation,
        colors,
      }),
    [data, nameField, valueField, resolvedRadius, rose, showLegend, animation, colors],
  );

  const { containerRef, getInstance } = useChart<EChartsType>(option);

  useEffect(() => {
    if (!onDataClick) return;
    const instance = getInstance();
    if (!instance) return;
    const handler = (params: { name: unknown; value: unknown; dataIndex: number }) => {
      onDataClick({
        name: String(params.name ?? ''),
        value: Number(params.value ?? 0),
        dataIndex: params.dataIndex,
      });
    };
    instance.on('click', handler);
    return () => {
      instance.off('click', handler);
    };
  }, [onDataClick, getInstance]);

  return (
    <div
      ref={containerRef}
      className={cx(styles.container, className)}
      style={{ height, ...style } as CSSProperties}
    />
  );
}
