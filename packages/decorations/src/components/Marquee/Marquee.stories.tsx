import type { Meta, StoryObj } from '@storybook/react-vite';
import { Marquee } from './Marquee';

const announcements = [
  '华东节点完成灰度升级，服务可用率 99.99%',
  '数据管道扩容至 40 节点，吞吐提升 35%',
  '数字孪生模块进入联调阶段',
];

const meta: Meta<typeof Marquee> = {
  title: 'Decorations/Marquee 跑马灯',
  component: Marquee,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Marquee>;

export const Basic: Story = {
  name: '无缝横向循环（悬停暂停）',
  args: { items: announcements, speed: 40 },
  render: (args) => (
    <div style={{ width: 720, border: '1px solid var(--as-color-border)', padding: '12px 16px' }}>
      <Marquee {...args} />
    </div>
  ),
};
