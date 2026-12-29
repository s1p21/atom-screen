import { describe, expect, it } from 'vitest';
import { resolveChartColors } from '../../hooks/useChartTheme';
import { buildFunnelOption } from './buildFunnelOption';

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

function firstSeries(option: ReturnType<typeof buildFunnelOption>): Record<string, unknown> {
  return (option.series as unknown as Array<Record<string, unknown>>)[0];
}

describe('buildFunnelOption', () => {
  it('按 nameField/valueField 组装漏斗数据', () => {
    const option = buildFunnelOption({
      data: [
        { stage: '访问', count: 1000 },
        { stage: '下单', count: 600 },
      ],
      nameField: 'stage',
      valueField: 'count',
      order: 'descending',
      animation: true,
      colors,
    });
    const series = firstSeries(option);
    expect(series.sort).toBe('descending');
    expect(series.data).toEqual([
      { name: '访问', value: 1000, itemStyle: { color: '#111111' } },
      { name: '下单', value: 600, itemStyle: { color: '#222222' } },
    ]);
  });

  it('order=ascending 时升序排列', () => {
    const option = buildFunnelOption({
      data: [{ name: 'a', value: 10 }],
      nameField: 'name',
      valueField: 'value',
      order: 'ascending',
      animation: false,
      colors,
    });
    expect(firstSeries(option).sort).toBe('ascending');
  });
});
