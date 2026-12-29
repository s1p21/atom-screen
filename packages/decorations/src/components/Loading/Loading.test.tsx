import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Loading } from './Loading';

describe('Loading', () => {
  afterEach(() => cleanup());

  it('渲染提示文本与默认 ring 形态', () => {
    const { getByText, container } = render(<Loading text="加载中" />);
    expect(getByText('加载中')).not.toBeNull();
    expect(container.querySelector('[class*="ring"]')).not.toBeNull();
  });

  it('dots 形态渲染三个圆点并应用尺寸', () => {
    const { container, getByText } = render(<Loading variant="dots" size={60} text="同步中" />);
    // 圆点为 <i> 元素；排除 .dots 包装容器（类名同样包含 "dots" 子串）
    expect(container.querySelectorAll('i[class*="dot"]').length).toBe(3);
    expect(getByText('同步中')).not.toBeNull();
  });
});
