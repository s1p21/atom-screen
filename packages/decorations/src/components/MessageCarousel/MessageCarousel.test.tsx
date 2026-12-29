import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MessageCarousel } from './MessageCarousel';

describe('MessageCarousel', () => {
  afterEach(() => cleanup());

  it('渲染全部消息且首条可见', () => {
    const { getByText, getAllByText } = render(
      <MessageCarousel items={['华东节点完成灰度升级', '数据管道扩容至 40 节点']} />,
    );
    expect(getByText('华东节点完成灰度升级')).not.toBeNull();
    // 全部消息都在 DOM 中（viewport 裁剪展示）
    expect(getAllByText(/节点/).length).toBeGreaterThanOrEqual(2);
  });

  it('空消息列表渲染占位', () => {
    const { getByText } = render(<MessageCarousel items={[]} />);
    expect(getByText('暂无消息')).not.toBeNull();
  });

  it('height 属性写入容器行高', () => {
    const { container } = render(<MessageCarousel items={['x']} height={56} interval={0} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.height).toBe('56px');
  });
});
