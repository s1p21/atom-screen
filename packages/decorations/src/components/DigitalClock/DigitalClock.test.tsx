import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DigitalClock } from './DigitalClock';
import { formatTime } from '../../utils/format';

describe('formatTime', () => {
  it('支持常用时间令牌', () => {
    const date = new Date(2026, 0, 2, 3, 4, 5);
    expect(formatTime(date, 'YYYY-MM-DD HH:mm:ss')).toBe('2026-01-02 03:04:05');
    expect(formatTime(date, 'HH:mm')).toBe('03:04');
  });
});

describe('DigitalClock', () => {
  afterEach(() => cleanup());

  it('受控时间源按模板渲染', () => {
    const { getByText } = render(
      <DigitalClock value={new Date(2026, 5, 15, 9, 30, 0)} format="YYYY-MM-DD HH:mm:ss" />,
    );
    expect(getByText('2026-06-15 09:30:00')).not.toBeNull();
  });

  it('默认展示 HH:mm:ss', () => {
    const { getByText } = render(<DigitalClock value={new Date(2026, 0, 1, 23, 59, 8)} />);
    expect(getByText('23:59:08')).not.toBeNull();
  });
});
