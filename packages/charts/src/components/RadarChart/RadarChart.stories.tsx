import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadarChart } from './RadarChart';

const indicators = [
  { name: '算力', max: 100 },
  { name: '存储', max: 100 },
  { name: '网络', max: 100 },
  { name: '安全', max: 100 },
  { name: '调度', max: 100 },
];

const meta: Meta<typeof RadarChart> = {
  title: 'Charts/RadarChart 雷达图',
  component: RadarChart,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof RadarChart>;

export const Basic: Story = {
  name: '双系列对比',
  args: {
    indicators,
    series: [
      { name: '华东', values: [86, 78, 92, 74, 88] },
      { name: '华北', values: [72, 88, 64, 90, 70] },
    ],
  },
  render: (args) => (
    <div style={{ width: 420, height: 380 }}>
      <RadarChart {...args} />
    </div>
  ),
};
