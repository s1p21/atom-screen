import { useEffect, useMemo, type CSSProperties } from 'react';
// echarts 按需注册：仅引入柱状图所需模块，保持 tree-shaking
import { BarChart as EChartsBarChart } from 'echarts/charts';
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { use } from 'echarts/core';
import type { EChartsType } from 'echarts/core';
import { cx } from '@atom-screen/core';
import { useChart } from '../../hooks/useChart';
import { resolveChartColors, useChartTheme } from '../../hooks/useChartTheme';
import { buildBarOption } from './buildBarOption';
import type { BarChartProps } from './BarChart.types';
import styles from './BarChart.module.css';

// eslint-disable-next-line react-hooks/rules-of-hooks -- echarts 的 use() 是模块注册函数，并非 React Hook
use([EChartsBarChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer]);

/**
 * 柱状图：AtomScreen 图表组件参考实现。
 * 生命周期由 useChart 统一管理，配色跟随主题上下文，可用 theme 属性单独覆盖。
 */
export function BarChart({
  data,
  xField,
  yField,
  seriesName,
  height,
  animation = true,
  barMaxWidth = 32,
  radius = 4,
  horizontal = false,
  theme,
  onDataClick,
  className,
  style,
}: BarChartProps) {
  const contextColors = useChartTheme();
  const colors = useMemo(
    () => (theme ? resolveChartColors(theme) : contextColors),
    [theme, contextColors],
  );
  const yFields = useMemo(() => (Array.isArray(yField) ? yField : [yField]), [yField]);

  const option = useMemo(
    () =>
      buildBarOption({
        data,
        xField,
        yFields,
        seriesName,
        animation,
        barMaxWidth,
        radius,
        horizontal,
        colors,
      }),
    [data, xField, yFields, seriesName, animation, barMaxWidth, radius, horizontal, colors],
  );

  const { containerRef, getInstance } = useChart<EChartsType>(option);

  useEffect(() => {
    if (!onDataClick) return;
    const instance = getInstance();
    if (!instance) return;
    const handler = (params: {
      name: unknown;
      value: unknown;
      seriesName?: unknown;
      dataIndex: number;
    }) => {
      onDataClick({
        name: String(params.name ?? ''),
        value: Number(params.value ?? 0),
        seriesName: params.seriesName == null ? undefined : String(params.seriesName),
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
