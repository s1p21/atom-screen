import type { Meta, StoryObj } from '@storybook/react-vite';
import { PanelTitle } from './PanelTitle';

const meta: Meta<typeof PanelTitle> = {
  title: 'Decorations/PanelTitle 区块标题',
  component: PanelTitle,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof PanelTitle>;

export const Basic: Story = {
  name: '标题 + LIVE 脉冲徽标',
  args: { title: '节点可用率排名', live: 'LIVE' },
  render: (args) => (
    <div style={{ width: 480, borderBottom: '1px solid var(--as-color-border)', paddingBottom: 12 }}>
      <PanelTitle {...args} />
    </div>
  ),
};
