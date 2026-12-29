import type { Meta, StoryObj } from '@storybook/react-vite';
import { Decoration } from './Decoration';

const meta: Meta<typeof Decoration> = {
  title: 'Decorations/Decoration 装饰线条',
  component: Decoration,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Decoration>;

export const Basic: Story = {
  name: '三种形态',
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
      {(['line', 'capsule', 'plus'] as const).map((type) => (
        <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ width: 120, color: 'var(--as-color-text-secondary)', fontSize: 13 }}>{type}</span>
          <span style={{ flex: 1, display: 'flex' }}>
            <Decoration type={type} />
          </span>
        </div>
      ))}
    </div>
  ),
};
