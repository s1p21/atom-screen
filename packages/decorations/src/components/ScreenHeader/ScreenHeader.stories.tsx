import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenHeader } from './ScreenHeader';

const meta: Meta<typeof ScreenHeader> = {
  title: 'Decorations/ScreenHeader 顶部标题头',
  component: ScreenHeader,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof ScreenHeader>;

export const Basic: Story = {
  name: '标题 + 装饰线 + 左右插槽',
  args: {
    title: '原子站 · 数据驾驶舱',
    height: 88,
    left: 'ATOMIC STATION',
    right: '14:00:00',
  },
  render: (args) => (
    <div style={{ width: 1200 }}>
      <ScreenHeader {...args} />
    </div>
  ),
};
