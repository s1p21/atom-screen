import { describe, expect, it } from 'vitest';
import { resolveChartColors } from '../../hooks/useChartTheme';
import { buildLineOption } from './buildLineOption';

const colors = resolveChartColors({
  name: 'test',
  variables: {},
  palette: ['#111111', '#222222', '#333333'],
  chart: {
    textColor: '#ffffff',
    textSecondaryColor: '#8ba7c7',
    borderColor: 'rgba(0,0,0,0.1)',
    tooltipBackground: 'rgba(0,0,0,0.9)',
  },
});

describe('buildLineOption', () => {
  const data = [
    { month: '1月', a: 10, b: 20 },
    { month: '2月', a: 30, b: 40 },
  ];

  it('单系列：不带图例，系列名生效', () => {
    const option = buildLineOption({
      data,
      xField: 'month',
      yFields: ['a'],
      seriesName: '产能',
      smooth: true,
      area: false,
      animation: true,
      colors,
    });
    expect(option.xAxis).toMatchObject({ type: 'category', data: ['1月', '2月'] });
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(1);
    expect(series[0]).toMatchObject({ name: '产能', type: 'line', smooth: true });
    expect(option.legend).toBeUndefined();
  });

  it('多系列：生成多条折线并带图例，按色板取色', () => {
    const option = buildLineOption({
      data,
      xField: 'month',
      yFields: ['a', 'b'],
      seriesName: undefined,
      smooth: false,
      area: false,
      animation: true,
      colors,
    });
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(2);
    expect(option.legend).toBeDefined();
    expect((series[1].name as string)).toBe('b');
    expect((series[0].lineStyle as Record<string, unknown>).color).toBe('#111111');
    expect((series[1].lineStyle as Record<string, unknown>).color).toBe('#222222');
  });

  it('area=true 时生成渐变面积样式', () => {
    const option = buildLineOption({
      data,
      xField: 'month',
      yFields: ['a'],
      seriesName: undefined,
      smooth: true,
      area: true,
      animation: true,
      colors,
    });
    const series = option.series as Array<Record<string, unknown>>;
    const areaStyle = series[0].areaStyle as Record<string, unknown>;
    expect(areaStyle).toBeDefined();
    expect((areaStyle.color as Record<string, unknown>).type).toBe('linear');
  });

  it('非法数值回落为 0', () => {
    const option = buildLineOption({
      data: [{ month: 'x', a: 'abc' }],
      xField: 'month',
      yFields: ['a'],
      seriesName: undefined,
      smooth: true,
      area: false,
      animation: false,
      colors,
    });
    const series = option.series as Array<{ data: number[] }>;
    expect(series[0].data).toEqual([0]);
  });

  it('step=true 时系列应用阶梯形态，默认无 markPoint', () => {
    const option = buildLineOption({
      data,
      xField: 'month',
      yFields: ['a'],
      seriesName: undefined,
      smooth: false,
      step: true,
      area: false,
      animation: true,
      colors,
    });
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].step).toBe('middle');
    expect(series[0].markPoint).toBeUndefined();
  });

  it('showExtremes=true 时生成最大/最小值标记', () => {
    const option = buildLineOption({
      data,
      xField: 'month',
      yFields: ['a'],
      seriesName: undefined,
      smooth: true,
      showExtremes: true,
      area: false,
      animation: true,
      colors,
    });
    const series = option.series as Array<Record<string, unknown>>;
    const markPoint = series[0].markPoint as { data: Array<{ type: string }> };
    expect(markPoint.data.map((item) => item.type)).toEqual(['max', 'min']);
  });
});
