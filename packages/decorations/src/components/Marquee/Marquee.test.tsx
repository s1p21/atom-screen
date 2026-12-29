import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Marquee } from './Marquee';

describe('Marquee', () => {
  afterEach(() => cleanup());

  it('渲染内容并复制一份用于无缝循环', () => {
    const { getAllByText, container } = render(<Marquee items={['公告一', '公告二']} />);
    // 两份副本各含全部条目
    expect(getAllByText('公告一').length).toBe(2);
    expect(getAllByText('公告二').length).toBe(2);
    // 第二份副本对辅助技术隐藏
    const hidden = container.querySelector('[aria-hidden="true"]');
    expect(hidden).not.toBeNull();
  });

  it('fade=false 时不渲染遮罩类', () => {
    const { container } = render(<Marquee items={['x']} fade={false} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).not.toContain('fade');
  });
});
