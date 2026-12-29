import { describe, expect, it } from 'vitest';
import { resolveChartColors } from '../../hooks/useChartTheme';
import { buildBarOption } from './buildBarOption';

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

describe('buildBarOption', () => {
  const data = [
    { month: '1月', a: 10, b: 20 },
    { month: '2月', a: 30, b: 40 },
  ];

  it('单系列：组装类目与数值', () => {
    const option = buildBarOption({
      data,
      xField: 'month',
      yFields: ['a'],
      seriesName: '产能',
      animation: true,
      barMaxWidth: 32,
      radius: 4,
      colors,
    });
    expect((option.xAxis as Record<string, unknown>).type).toBe('category');
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(1);
    expect(series[0]).toMatchObject({ name: '产能', type: 'bar' });
    expect((series[0].itemStyle as Record<string, unknown>).borderRadius).toEqual([4, 4, 0, 0]);
    expect(option.legend).toBeUndefined();
  });

  it('多系列：按色板取色并显示图例', () => {
    const option = buildBarOption({
      data,
      xField: 'month',
      yFields: ['a', 'b'],
      seriesName: undefined,
      animation: true,
      barMaxWidth: 32,
      radius: 4,
      colors,
    });
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(2);
    expect((series[1].itemStyle as Record<string, unknown>).color).toBe('#222222');
    expect(option.legend).toBeDefined();
  });

  it('非法数值回落为 0', () => {
    const option = buildBarOption({
      data: [{ month: 'x', a: 'abc' }],
      xField: 'month',
      yFields: ['a'],
      seriesName: undefined,
      animation: false,
      barMaxWidth: 32,
      radius: 4,
      colors,
    });
    const series = option.series as Array<{ data: number[] }>;
    expect(series[0].data).toEqual([0]);
  });
});

describe('buildBarOption · horizontal 横向模式', () => {
  const data = [
    { name: '华东', value: 96 },
    { name: '华北', value: 88 },
  ];

  it('坐标轴互换：类目轴到 yAxis 且倒序（排名第一名在顶部）', () => {
    const option = buildBarOption({
      data,
      xField: 'name',
      yFields: ['value'],
      seriesName: '达成率',
      animation: true,
      barMaxWidth: 24,
      radius: 4,
      horizontal: true,
      colors,
    });
    expect((option.yAxis as Record<string, unknown>).type).toBe('category');
    expect((option.yAxis as Record<string, unknown>).inverse).toBe(true);
    expect((option.xAxis as Record<string, unknown>).type).toBe('value');
  });

  it('圆角方向转向条形生长方向', () => {
    const option = buildBarOption({
      data,
      xField: 'name',
      yFields: ['value'],
      seriesName: undefined,
      animation: true,
      barMaxWidth: 24,
      radius: 6,
      horizontal: true,
      colors,
    });
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].itemStyle).toMatchObject({ borderRadius: [0, 6, 6, 0] });
  });

  it('默认纵向模式不受影响', () => {
    const option = buildBarOption({
      data,
      xField: 'name',
      yFields: ['value'],
      seriesName: undefined,
      animation: true,
      barMaxWidth: 24,
      radius: 4,
      colors,
    });
    expect((option.xAxis as Record<string, unknown>).type).toBe('category');
    expect((option.yAxis as Record<string, unknown>).type).toBe('value');
  });
});
