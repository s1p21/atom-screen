import type { Meta, StoryObj } from '@storybook/react-vite';
import { DigitalClock } from './DigitalClock';

const meta: Meta<typeof DigitalClock> = {
  title: 'Decorations/DigitalClock 数字时钟',
  component: DigitalClock,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof DigitalClock>;

export const Basic: Story = {
  name: '每秒自更新（HH:mm:ss）',
  args: {},
};

export const 带日期: Story = {
  name: '完整日期时间',
  args: { format: 'YYYY-MM-DD HH:mm:ss' },
  render: (args) => <DigitalClock {...args} />,
};
