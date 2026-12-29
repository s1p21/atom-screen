import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenTabs } from './ScreenTabs';
import type { ScreenTabsProps } from './ScreenTabs.types';

function TabsDemo(args: ScreenTabsProps) {
  const [key, setKey] = useState('overview');
  return (
    <div>
      <ScreenTabs {...args} activeKey={key} onChange={setKey} />
      <p style={{ marginTop: 16, color: 'var(--as-color-text-secondary)' }}>当前激活：{key}</p>
    </div>
  );
}

const meta: Meta<typeof ScreenTabs> = {
  title: 'Decorations/ScreenTabs 业务切换',
  component: ScreenTabs,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof ScreenTabs>;

export const Basic: Story = {
  name: '非受控（点击切换）',
  args: {
    items: [
      { key: 'overview', label: '总览' },
      { key: 'monitor', label: '监控' },
      { key: 'analysis', label: '分析' },
    ],
  },
  render: (args) => <TabsDemo {...args} />,
};
