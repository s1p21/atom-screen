import type { Meta, StoryObj } from '@storybook/react-vite';
import { DigitalFlop } from './DigitalFlop';

const meta: Meta<typeof DigitalFlop> = {
  title: 'Decorations/DigitalFlop 数字翻牌',
  component: DigitalFlop,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof DigitalFlop>;

export const Basic: Story = {
  name: '滚动动画 + 千分位 + 前后缀',
  args: { value: 125680, prefix: '¥', suffix: '万元', duration: 1200 },
  render: (args) => (
    <div style={{ fontSize: 48, display: 'flex', gap: 64, alignItems: 'baseline' }}>
      <DigitalFlop {...args} />
    </div>
  ),
};

export const 小数与无分隔: Story = {
  name: '小数位 / 关闭分隔符',
  render: () => (
    <div style={{ display: 'flex', gap: 64, fontSize: 32 }}>
      <DigitalFlop value={99.99} precision={2} suffix="%" duration={0} />
      <DigitalFlop value={9876543} separator="" duration={0} />
    </div>
  ),
};
