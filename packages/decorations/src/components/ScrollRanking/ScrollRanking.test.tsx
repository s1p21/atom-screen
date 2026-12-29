import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ScrollRanking } from './ScrollRanking';

const items = [
  { name: '华东', value: 98.2 },
  { name: '华北', value: 96.7 },
  { name: '华南', value: 95.4 },
];

describe('ScrollRanking', () => {
  afterEach(() => cleanup());

  it('按传入顺序渲染并编号', () => {
    const { getByText } = render(<ScrollRanking items={items} interval={0} />);
    expect(getByText('华东')).not.toBeNull();
    expect(getByText('98.2')).not.toBeNull();
    // 第一名序号
    expect(getByText('1')).not.toBeNull();
  });

  it('sort=true 按数值降序排名', () => {
    const reordered = [items[2], items[0], items[1]];
    const { getByText } = render(<ScrollRanking items={reordered} sort interval={0} />);
    // 最高值 98.2 应获得第一名徽标；通过行结构校验排序后的第一行是华东
    const rows = document.querySelectorAll('[class*="rowHead"]');
    expect(rows[0].textContent).toContain('华东');
    expect(getByText('1')).not.toBeNull();
  });

  it('bar 进度条宽度按最大值归一化', () => {
    const { container } = render(<ScrollRanking items={items} interval={0} />);
    const bars = container.querySelectorAll<HTMLElement>('[class*="bar"]');
    expect(bars.length).toBe(3);
    // 华东 98.2 为最大值 → 宽度 100%
    expect(bars[0].style.width).toBe('100%');
  });

  it('字符串值不渲染进度条', () => {
    const { container } = render(
      <ScrollRanking items={[{ name: 'A', value: '98%' }]} interval={0} />,
    );
    expect(container.querySelectorAll('[class*="track"]').length).toBe(0);
  });

  it('skin 写入 data-skin 属性，neon 皮肤序号补零', () => {
    const { container, getByText } = render(
      <ScrollRanking items={[{ name: '华东', value: 98.2 }]} skin="neon" interval={0} />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute('data-skin')).toBe('neon');
    expect(getByText('01')).not.toBeNull();
  });

  it('classic 皮肤不做序号补零', () => {
    const { getByText, queryByText } = render(
      <ScrollRanking items={[{ name: '华东', value: 98.2 }]} interval={0} />,
    );
    expect(getByText('1')).not.toBeNull();
    expect(queryByText('01')).toBeNull();
  });
});
