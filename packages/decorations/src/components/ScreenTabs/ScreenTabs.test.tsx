import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ScreenTabs } from './ScreenTabs';

const items = [
  { key: 'cockpit', label: '驾驶舱' },
  { key: 'gallery', label: '组件画廊' },
];

describe('ScreenTabs', () => {
  afterEach(() => cleanup());

  it('默认激活第一项', () => {
    const { getByRole } = render(<ScreenTabs items={items} />);
    expect(getByRole('tab', { name: '驾驶舱' }).getAttribute('aria-selected')).toBe('true');
    expect(getByRole('tab', { name: '组件画廊' }).getAttribute('aria-selected')).toBe('false');
  });

  it('非受控模式：点击切换激活项并触发 onChange', () => {
    const onChange = vi.fn();
    const { getByRole } = render(<ScreenTabs items={items} onChange={onChange} />);
    fireEvent.click(getByRole('tab', { name: '组件画廊' }));
    expect(getByRole('tab', { name: '组件画廊' }).getAttribute('aria-selected')).toBe('true');
    expect(onChange).toHaveBeenCalledWith('gallery');
  });

  it('受控模式：激活项跟随 activeKey', () => {
    const { getByRole } = render(<ScreenTabs items={items} activeKey="gallery" />);
    expect(getByRole('tab', { name: '组件画廊' }).getAttribute('aria-selected')).toBe('true');
    expect(getByRole('tab', { name: '驾驶舱' }).getAttribute('aria-selected')).toBe('false');
  });
});
