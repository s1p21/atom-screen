import { useEffect, useMemo, type CSSProperties } from 'react';
// echarts 按需注册：仅引入折线图所需模块，保持 tree-shaking
import { LineChart as EChartsLineChart } from 'echarts/charts';
import { GridComponent, LegendComponent, MarkPointComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { use } from 'echarts/core';
import type { EChartsType } from 'echarts/core';
import { cx } from '@atom-screen/core';
import { useChart } from '../../hooks/useChart';
import { resolveChartColors, useChartTheme } from '../../hooks/useChartTheme';
import { buildLineOption } from './buildLineOption';
import type { LineChartProps } from './LineChart.types';
import styles from '../BarChart/BarChart.module.css';

// eslint-disable-next-line react-hooks/rules-of-hooks -- echarts 的 use() 是模块注册函数，并非 React Hook
use([
  EChartsLineChart,
  GridComponent,
  LegendComponent,
  MarkPointComponent,
  TooltipComponent,
  CanvasRenderer,
]);

/** 折线图：支持平滑曲线、面积渐变、阶梯跃迁与极值标记，多系列自动着色并显示图例。 */
export function LineChart({
  data,
  xField,
  yField,
  seriesName,
  smooth = true,
  step = false,
  showExtremes = false,
  area = false,
  height,
  animation = true,
  theme,
  onDataClick,
  className,
  style,
}: LineChartProps) {
  const contextColors = useChartTheme();
  const colors = useMemo(
    () => (theme ? resolveChartColors(theme) : contextColors),
    [theme, contextColors],
  );
  const yFields = useMemo(() => (Array.isArray(yField) ? yField : [yField]), [yField]);

  const option = useMemo(
    () =>
      buildLineOption({
        data,
        xField,
        yFields,
        seriesName,
        smooth,
        step,
        showExtremes,
        area,
        animation,
        colors,
      }),
    [data, xField, yFields, seriesName, smooth, step, showExtremes, area, animation, colors],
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
