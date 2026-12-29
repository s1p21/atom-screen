import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { registerTheme } from '../../theme/registry';
import { Screen } from './Screen';

// test/setup.ts 中 ResizeObserver mock 上报容器尺寸 1024 × 768
const MOCK_SCALE_CONTAIN = 1024 / 1920; // min(1024/1920, 768/1080)

describe('Screen', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('按设计稿尺寸渲染画布，并应用 contain 等比缩放', () => {
    const { container } = render(
      <Screen width={1920} height={1080}>
        <div>面板内容</div>
      </Screen>,
    );

    const canvas = container.querySelector<HTMLElement>('.atom-screen-canvas');
    expect(canvas).not.toBeNull();
    expect(canvas!.style.width).toBe('1920px');
    expect(canvas!.style.height).toBe('1080px');
    // jsdom 会截断 CSS 数值精度，这里解析后按容差比较
    const scaleText = canvas!.style.transform.match(/scale\(([\d.]+)\)/)?.[1];
    expect(Number(scaleText)).toBeCloseTo(MOCK_SCALE_CONTAIN, 5);
    expect(canvas!.textContent).toContain('面板内容');
  });

  it('应用主题变量到画布根节点', () => {
    const theme = {
      name: 'test-theme',
      variables: { '--as-color-primary': '#123456', '--as-color-background': '#000000' },
    };
    const { container } = render(
      <Screen theme={theme}>
        <span>x</span>
      </Screen>,
    );

    const canvas = container.querySelector<HTMLElement>('.atom-screen-canvas')!;
    expect(canvas.style.getPropertyValue('--as-color-primary')).toBe('#123456');
    // background 缺省时读取主题背景变量
    expect(canvas.style.background).toContain('0, 0, 0');
  });

  it('支持按名称解析已注册主题', () => {
    registerTheme({ name: 'brand-x', variables: { '--as-color-primary': '#abcdef' } });
    const { container } = render(
      <Screen theme="brand-x">
        <span>x</span>
      </Screen>,
    );

    const canvas = container.querySelector<HTMLElement>('.atom-screen-canvas')!;
    expect(canvas.style.getPropertyValue('--as-color-primary')).toBe('#abcdef');
  });

  it('未知主题名回落默认主题并给出开发期警告', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(
      <Screen theme="not-registered">
        <span>x</span>
      </Screen>,
    );

    const canvas = container.querySelector<HTMLElement>('.atom-screen-canvas')!;
    // 默认主题背景 #06152F
    expect(canvas.style.background).toContain('6, 21, 47');
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('not-registered'));
  });

  it('background 属性优先于主题背景变量', () => {
    const { container } = render(
      <Screen background="#010203">
        <span>x</span>
      </Screen>,
    );

    const canvas = container.querySelector<HTMLElement>('.atom-screen-canvas')!;
    expect(canvas.style.background).toBe('rgb(1, 2, 3)');
  });
});
