import type { Meta, StoryObj } from '@storybook/react-vite';
import { LineChart } from './LineChart';

const traffic = [
  { time: '08:00', inbound: 320, outbound: 240 },
  { time: '10:00', inbound: 452, outbound: 380 },
  { time: '12:00', inbound: 601, outbound: 420 },
  { time: '14:00', inbound: 548, outbound: 466 },
  { time: '16:00', inbound: 702, outbound: 510 },
  { time: '18:00', inbound: 866, outbound: 640 },
  { time: '20:00', inbound: 634, outbound: 520 },
];

const meta: Meta<typeof LineChart> = {
  title: 'Charts/LineChart 折线图',
  component: LineChart,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof LineChart>;

const frame = (args: React.ComponentProps<typeof LineChart>) => (
  <div style={{ width: 640, height: 320 }}>
    <LineChart {...args} />
  </div>
);

export const Area: Story = {
  name: '多系列 + 面积渐变',
  args: {
    data: traffic,
    xField: 'time',
    yField: ['inbound', 'outbound'],
    area: true,
  },
  render: frame,
};

export const Step: Story = {
  name: '阶梯跃迁',
  args: {
    data: traffic,
    xField: 'time',
    yField: 'inbound',
    seriesName: '入站',
    step: true,
    smooth: false,
  },
  render: frame,
};

export const Extremes: Story = {
  name: '极值标记',
  args: {
    data: traffic,
    xField: 'time',
    yField: 'inbound',
    seriesName: '入站',
    area: true,
    showExtremes: true,
  },
  render: frame,
};
