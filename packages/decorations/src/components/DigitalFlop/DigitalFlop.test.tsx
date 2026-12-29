import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DigitalFlop } from './DigitalFlop';
import { formatNumber } from '../../utils/format';

describe('formatNumber', () => {
  it('按千分位分组并保留小数位', () => {
    expect(formatNumber(1234567.891, 2)).toBe('1,234,567.89');
    expect(formatNumber(42, 0)).toBe('42');
  });

  it('空分隔符关闭分组，负数保留符号', () => {
    expect(formatNumber(1234567, 0, '')).toBe('1234567');
    expect(formatNumber(-9876543.21, 2)).toBe('-9,876,543.21');
  });
});

describe('DigitalFlop', () => {
  afterEach(() => cleanup());

  it('duration=0 直接显示格式化后的目标值', () => {
    const { getByText } = render(
      <DigitalFlop value={125680} prefix="¥" suffix="万元" duration={0} />,
    );
    expect(getByText('125,680')).not.toBeNull();
    expect(getByText('¥')).not.toBeNull();
    expect(getByText('万元')).not.toBeNull();
  });

  it('支持小数位与关闭分隔符', () => {
    const { getByText } = render(
      <DigitalFlop value={99.5} precision={1} separator="" duration={0} />,
    );
    expect(getByText('99.5')).not.toBeNull();
  });
});
