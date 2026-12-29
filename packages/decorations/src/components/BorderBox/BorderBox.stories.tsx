import type { Meta, StoryObj } from '@storybook/react-vite';
import { BorderBox } from './BorderBox';

const meta: Meta<typeof BorderBox> = {
  title: 'Decorations/BorderBox 边框',
  component: BorderBox,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof BorderBox>;

const frame = (args: React.ComponentProps<typeof BorderBox>) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
    {(['corner', 'frame', 'line'] as const).map((type) => (
      <div key={type} style={{ height: 180 }}>
        <BorderBox {...args} type={type}>
          <div
            style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--as-color-text-secondary)',
            }}
          >
            type=&quot;{type}&quot;
          </div>
        </BorderBox>
      </div>
    ))}
  </div>
);

export const 三种类型: Story = {
  args: { animated: true },
  render: frame,
};

export const 自定义颜色: Story = {
  name: '自定义颜色 color / background',
  args: { color: '#FF3E9D', background: 'rgba(255, 62, 157, 0.06)' },
  render: frame,
};
