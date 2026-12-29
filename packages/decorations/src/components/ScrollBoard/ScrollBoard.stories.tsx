import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollBoard } from './ScrollBoard';

const alarmRows = [
  ['12:01', '警告', 'CPU 使用率超过 80%', '华东-03'],
  ['11:47', '提示', '例行巡检完成', '华北-01'],
  ['11:32', '严重', '数据库主从延迟 15s', '华南-02'],
  ['11:15', '警告', '消息队列堆积 2 万条', '西南-01'],
  ['10:58', '提示', '灰度发布完成', '东北-02'],
  ['10:40', '警告', '磁盘使用率 85%', '西北-04'],
  ['10:22', '提示', '备份任务成功', '华东-01'],
];

const meta: Meta<typeof ScrollBoard> = {
  title: 'Decorations/ScrollBoard 滚动表格',
  component: ScrollBoard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof ScrollBoard>;

export const Basic: Story = {
  name: '基础（自动轮播 + 悬停暂停）',
  args: {
    header: ['时间', '级别', '告警内容', '节点'],
    rows: alarmRows,
    widths: [1, 1, 3, 1.2],
    rowHeight: 42,
    visibleRows: 5,
    interval: 2600,
  },
  render: (args) => (
    <div style={{ width: 720 }}>
      <ScrollBoard {...args} />
    </div>
  ),
};

export const 插槽单元格: Story = {
  name: '插槽单元格（ReactNode）',
  args: {
    header: ['节点', '状态', '耗时'],
    rows: [
      ['星河园区', <span key="1" style={{ color: 'var(--as-color-success)' }}>● 正常</span>, '12ms'],
      ['云海中心', <span key="2" style={{ color: 'var(--as-color-primary)' }}>● 处理中</span>, '18ms'],
      ['光谷基地', <span key="3" style={{ color: 'var(--as-color-warning)' }}>● 拥塞</span>, '31ms'],
    ],
    interval: 0,
  },
  render: Basic.render,
};
