import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarChart } from './BarChart';

const monthly = [
  { month: '1月', output: 820 },
  { month: '2月', output: 932 },
  { month: '3月', output: 1010 },
  { month: '4月', output: 934 },
  { month: '5月', output: 1290 },
  { month: '6月', output: 1330 },
];

const regions = [
  { name: '华东', value: 96.8 },
  { name: '华北', value: 88.5 },
  { name: '华南', value: 81.2 },
  { name: '西南', value: 75.6 },
  { name: '东北', value: 69.3 },
];

const meta: Meta<typeof BarChart> = {
  title: 'Charts/BarChart 柱状图',
  component: BarChart,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof BarChart>;

const frame = (args: React.ComponentProps<typeof BarChart>) => (
  <div style={{ width: 640, height: 320 }}>
    <BarChart {...args} />
  </div>
);

export const Vertical: Story = {
  name: '纵向（单系列）',
  args: { data: monthly, xField: 'month', yField: 'output', seriesName: '产能' },
  render: frame,
};

export const Horizontal: Story = {
  name: '横向（排名条形）',
  args: {
    data: regions,
    xField: 'name',
    yField: 'value',
    seriesName: '达成率',
    horizontal: true,
    barMaxWidth: 18,
    radius: 3,
  },
  render: frame,
};
