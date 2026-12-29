import { describe, expect, it } from 'vitest';
import { resolveChartColors } from '../../hooks/useChartTheme';
import { buildPieOption } from './buildPieOption';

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

/** ComposeOption 的 series 为 Arrayable | undefined，测试中放宽为通用结构访问。 */
function firstSeries(option: ReturnType<typeof buildPieOption>): Record<string, unknown> {
  return (option.series as unknown as Array<Record<string, unknown>>)[0];
}

describe('buildPieOption', () => {
  it('按 nameField/valueField 组装扇区数据', () => {
    const option = buildPieOption({
      data: [
        { kind: 'HTTP', count: 420 },
        { kind: 'TCP', count: 380 },
      ],
      nameField: 'kind',
      valueField: 'count',
      radius: ['55%', '82%'],
      showLegend: true,
      animation: true,
      colors,
    });
    const series = firstSeries(option);
    expect(series.radius).toEqual(['55%', '82%']);
    expect(series.data).toEqual([
      { name: 'HTTP', value: 420, itemStyle: { color: '#111111' } },
      { name: 'TCP', value: 380, itemStyle: { color: '#222222' } },
    ]);
    expect(option.legend).toBeDefined();
  });

  it('showLegend=false 时不生成图例', () => {
    const option = buildPieOption({
      data: [{ name: 'a', value: 1 }],
      nameField: 'name',
      valueField: 'value',
      radius: ['55%', '82%'],
      showLegend: false,
      animation: false,
      colors,
    });
    expect(option.legend).toBeUndefined();
  });

  it('rose=true 时启用南丁格尔玫瑰模式', () => {
    const option = buildPieOption({
      data: [{ name: 'a', value: 1 }],
      nameField: 'name',
      valueField: 'value',
      radius: ['55%', '82%'],
      rose: true,
      showLegend: false,
      animation: false,
      colors,
    });
    const series = firstSeries(option);
    expect(series.roseType).toBe('radius');
  });

  it('默认不启用玫瑰模式', () => {
    const option = buildPieOption({
      data: [{ name: 'a', value: 1 }],
      nameField: 'name',
      valueField: 'value',
      radius: ['55%', '82%'],
      showLegend: false,
      animation: false,
      colors,
    });
    const series = firstSeries(option);
    expect(series.roseType).toBeUndefined();
  });
});
