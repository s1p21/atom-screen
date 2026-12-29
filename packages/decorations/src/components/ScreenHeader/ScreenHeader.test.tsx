import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PanelTitle } from '../PanelTitle';
import { ScreenHeader } from './ScreenHeader';

describe('PanelTitle', () => {
  afterEach(() => cleanup());

  it('渲染标题与 LIVE 徽标', () => {
    const { getByText } = render(<PanelTitle title="节点可用率排名" live="LIVE" />);
    expect(getByText('节点可用率排名')).not.toBeNull();
    expect(getByText('LIVE')).not.toBeNull();
  });

  it('badge 与 accent 可定制', () => {
    const { getByText, container } = render(
      <PanelTitle title="告警面板" badge="实时数据" accent={false} />,
    );
    expect(getByText('实时数据')).not.toBeNull();
    const root = container.firstElementChild as HTMLElement;
    // accent=false 时没有强调条元素
    expect(root.querySelectorAll('[class*="accent"]').length).toBe(0);
  });
});

describe('ScreenHeader', () => {
  afterEach(() => cleanup());

  it('渲染标题、装饰线与左右插槽', () => {
    const { getByText, getByTestId } = render(
      <ScreenHeader
        title="原子站 · 数据驾驶舱"
        left={<span data-testid="left">LEFT</span>}
        right={<span data-testid="right">RIGHT</span>}
      />,
    );
    expect(getByText('原子站 · 数据驾驶舱')).not.toBeNull();
    expect(getByTestId('left')).not.toBeNull();
    expect(getByTestId('right')).not.toBeNull();
  });

  it('showLine=false 时不渲染装饰线', () => {
    const { container } = render(<ScreenHeader title="T" showLine={false} />);
    expect(container.querySelectorAll('[class*="line"]').length).toBe(0);
  });

  it('height 属性写入头部行高', () => {
    const { container } = render(<ScreenHeader title="T" height={96} />);
    const header = container.querySelector('header') as HTMLElement;
    expect(header.style.height).toBe('96px');
  });
});
