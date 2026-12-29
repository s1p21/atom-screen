import type { Meta, StoryObj } from '@storybook/react-vite';
import { GaugeChart } from './GaugeChart';

const meta: Meta<typeof GaugeChart> = {
  title: 'Charts/GaugeChart 仪表盘',
  component: GaugeChart,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof GaugeChart>;

export const Basic: Story = {
  name: '进度环（默认）',
  args: { value: 78.4, max: 100, name: '负载', unit: '%', precision: 1 },
  render: (args) => (
    <div style={{ width: 360, height: 300 }}>
      <GaugeChart {...args} />
    </div>
  ),
};
