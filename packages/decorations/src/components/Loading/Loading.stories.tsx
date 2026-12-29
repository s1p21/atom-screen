import type { Meta, StoryObj } from '@storybook/react-vite';
import { Loading } from './Loading';

const meta: Meta<typeof Loading> = {
  title: 'Decorations/Loading 加载动画',
  component: Loading,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Loading>;

export const Basic: Story = {
  name: '两种形态',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32, maxWidth: 480 }}>
      <div style={{ border: '1px solid var(--as-color-border)', height: 160 }}>
        <Loading text="加载中" />
      </div>
      <div style={{ border: '1px solid var(--as-color-border)', height: 160 }}>
        <Loading variant="dots" size={32} text="数据同步" />
      </div>
    </div>
  ),
};
