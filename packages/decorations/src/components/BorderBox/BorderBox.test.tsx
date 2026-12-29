import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { BorderBox } from './BorderBox';

describe('BorderBox', () => {
  afterEach(() => cleanup());

  it('渲染子内容并应用类型类名', () => {
    const { container, getByText } = render(
      <BorderBox type="corner">
        <span>面板内容</span>
      </BorderBox>,
    );
    expect(getByText('面板内容')).not.toBeNull();
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain('borderBox');
    expect(root.className).toContain('corner');
  });

  it('自定义颜色与背景写入组件级 CSS 变量', () => {
    const { container } = render(
      <BorderBox color="#FF0000" background="#001122">
        <span>x</span>
      </BorderBox>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue('--as-borderbox-color')).toBe('#FF0000');
    expect(root.style.getPropertyValue('--as-borderbox-background')).toBe('#001122');
  });

  it('animated=false 时不渲染扫光元素', () => {
    const { container } = render(
      <BorderBox type="corner" animated={false}>
        <span>x</span>
      </BorderBox>,
    );
    expect(container.querySelector('span[aria-hidden]')).toBeNull();
  });
});
