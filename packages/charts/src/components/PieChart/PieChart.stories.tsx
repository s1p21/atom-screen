import type { Meta, StoryObj } from '@storybook/react-vite';
import { PieChart } from './PieChart';

const sources = [
  { name: '直连', value: 420 },
  { name: '代理', value: 310 },
  { name: 'CDN', value: 260 },
  { name: '专线', value: 180 },
];

const meta: Meta<typeof PieChart> = {
  title: 'Charts/PieChart 饼图',
  component: PieChart,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof PieChart>;

const frame = (args: React.ComponentProps<typeof PieChart>) => (
  <div style={{ width: 420, height: 360 }}>
    <PieChart {...args} />
  </div>
);

export const Ring: Story = {
  name: '环形图（默认）',
  args: { data: sources, nameField: 'name', valueField: 'value' },
  render: frame,
};

export const Rose: Story = {
  name: '南丁格尔玫瑰',
  args: { data: sources, nameField: 'name', valueField: 'value', rose: true },
  render: frame,
};
