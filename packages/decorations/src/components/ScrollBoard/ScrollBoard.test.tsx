import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ScrollBoard } from './ScrollBoard';

describe('ScrollBoard', () => {
  afterEach(() => cleanup());

  it('渲染表头与数据行', () => {
    const { getByText, getAllByText } = render(
      <ScrollBoard
        header={['节点', '状态', '耗时']}
        rows={[
          ['A1', '正常', '12ms'],
          ['A2', '正常', '15ms'],
        ]}
        interval={0}
      />,
    );
    expect(getByText('节点')).not.toBeNull();
    expect(getByText('A1')).not.toBeNull();
    expect(getByText('15ms')).not.toBeNull();
    // 状态列出现两次
    expect(getAllByText('正常').length).toBe(2);
  });

  it('空数据时渲染占位', () => {
    const { getByText } = render(<ScrollBoard header={['A']} rows={[]} />);
    expect(getByText('暂无数据')).not.toBeNull();
  });

  it('按列宽权重应用 flex-grow 样式', () => {
    const { getByText } = render(
      <ScrollBoard
        header={['名称', '数值']}
        widths={[2, 1]}
        rows={[['x', '1']]}
        interval={0}
      />,
    );
    // jsdom 对 flex 简写解析不全，断言内联样式属性而非 CSSStyleDeclaration
    expect(getByText('名称').getAttribute('style')).toContain('2');
    expect(getByText('数值').getAttribute('style')).toContain('1');
  });
});
