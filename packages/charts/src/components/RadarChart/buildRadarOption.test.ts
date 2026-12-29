import { describe, expect, it } from 'vitest';
import { resolveChartColors } from '../../hooks/useChartTheme';
import { buildRadarOption } from './buildRadarOption';

const colors = resolveChartColors({
  name: 'test',
  variables: {},
  palette: ['#111111', '#222222'],
  chart: {
    textColor: '#ffffff',
    textSecondaryColor: '#8ba7c7',
    borderColor: 'rgba(0,0,0,0.1)',
    tooltipBackground: 'rgba(0,0,0,0.9)',
  },
});

describe('buildRadarOption', () => {
  const indicators = [
    { name: '算力', max: 100 },
    { name: '存储', max: 100 },
    { name: '网络', max: 100 },
  ];

  it('组装维度与系列数据', () => {
    const option = buildRadarOption({
      indicators,
      series: [{ name: '华东', values: [80, 90, 70] }],
      area: true,
      animation: true,
      colors,
    });
    expect((option.radar as { indicator: unknown }).indicator).toEqual([
      { name: '算力', max: 100 },
      { name: '存储', max: 100 },
      { name: '网络', max: 100 },
    ]);
    const series = option.series as unknown as Array<{ data: Array<Record<string, unknown>> }>;
    expect(series[0].data[0]).toMatchObject({ name: '华东', value: [80, 90, 70] });
    expect(option.legend).toBeUndefined();
  });

  it('多系列时显示图例，area=false 不填充', () => {
    const option = buildRadarOption({
      indicators,
      series: [
        { name: '华东', values: [80, 90, 70] },
        { name: '华北', values: [60, 70, 85] },
      ],
      area: false,
      animation: false,
      colors,
    });
    expect(option.legend).toBeDefined();
    const series = option.series as unknown as Array<{ data: Array<Record<string, unknown>> }>;
    expect((series[0].data[1] as { name: string }).name).toBe('华北');
    expect((series[0].data[0] as { areaStyle?: unknown }).areaStyle).toBeUndefined();
  });
});
