import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Decoration } from './Decoration';

describe('Decoration', () => {
  afterEach(() => cleanup());

  it('渲染对应形态类名', () => {
    const { container } = render(<Decoration type="capsule" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain('decoration');
    expect(root.className).toContain('capsule');
  });

  it('自定义颜色写入组件级 CSS 变量', () => {
    const { container } = render(<Decoration type="line" color="#FF0000" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue('--as-decoration-color')).toBe('#FF0000');
  });

  it('animated=false 不带动效类名', () => {
    const { container } = render(<Decoration animated={false} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).not.toContain('animated');
  });
});
