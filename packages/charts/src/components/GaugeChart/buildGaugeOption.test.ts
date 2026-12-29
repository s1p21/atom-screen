import { describe, expect, it } from 'vitest';
import { resolveChartColors } from '../../hooks/useChartTheme';
import { buildGaugeOption } from './buildGaugeOption';

const colors = resolveChartColors({
  name: 'test',
  variables: {},
  palette: ['#111111'],
  chart: {
    textColor: '#ffffff',
    textSecondaryColor: '#8ba7c7',
    borderColor: 'rgba(0,0,0,0.1)',
    tooltipBackground: 'rgba(0,0,0,0.9)',
  },
});

/** ComposeOption 的 series 为 Arrayable | undefined，测试中放宽为通用结构访问。 */
function firstSeries(option: ReturnType<typeof buildGaugeOption>): Record<string, unknown> {
  return (option.series as unknown as Array<Record<string, unknown>>)[0];
}

describe('buildGaugeOption', () => {
  it('数值超限量程时收敛到边界', () => {
    const option = buildGaugeOption({
      value: 150,
      max: 100,
      name: '负载',
      unit: '%',
      precision: 0,
      animation: true,
      colors,
    });
    const series = firstSeries(option);
    const data = series.data as Array<{ value: number }>;
    expect(data[0].value).toBe(100);
    expect(series.max).toBe(100);
  });

  it('无单位时 detail 不拼接单位富文本', () => {
    const option = buildGaugeOption({
      value: 66.6,
      max: 100,
      name: undefined,
      unit: undefined,
      precision: 1,
      animation: false,
      colors,
    });
    const series = firstSeries(option);
    const detail = series.detail as { formatter: string };
    const title = series.title as { show: boolean };
    expect(detail.formatter).toBe('66.6');
    expect(title.show).toBe(false);
  });

  it('带单位时使用富文本模板', () => {
    const option = buildGaugeOption({
      value: 80,
      max: 100,
      name: '健康度',
      unit: '%',
      precision: 0,
      animation: true,
      colors,
    });
    const detail = (firstSeries(option).detail as { formatter: string });
    expect(detail.formatter).toBe('{value|80}{unit|%}');
  });
});
