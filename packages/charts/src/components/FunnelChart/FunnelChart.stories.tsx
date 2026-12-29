import type { Meta, StoryObj } from '@storybook/react-vite';
import { FunnelChart } from './FunnelChart';

const stages = [
  { name: '访问', value: 8600 },
  { name: '注册', value: 5400 },
  { name: '试用', value: 3200 },
  { name: '付费', value: 1800 },
  { name: '续费', value: 1240 },
];

const meta: Meta<typeof FunnelChart> = {
  title: 'Charts/FunnelChart 漏斗图',
  component: FunnelChart,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof FunnelChart>;

export const Basic: Story = {
  name: '转化漏斗（降序）',
  args: { data: stages, nameField: 'name', valueField: 'value' },
  render: (args) => (
    <div style={{ width: 420, height: 400 }}>
      <FunnelChart {...args} />
    </div>
  ),
};
