import type { Meta, StoryObj } from '@storybook/react-vite';
import { MessageCarousel } from './MessageCarousel';

const messages = [
  '[调度] 星河园区算力配额已扩容至 120 PFLOPS',
  '[运维] 全链路巡检完成，未发现异常项',
  '[容量] 华南对象存储使用率达到 82%，请关注',
];

const meta: Meta<typeof MessageCarousel> = {
  title: 'Decorations/MessageCarousel 消息轮播',
  component: MessageCarousel,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof MessageCarousel>;

export const Basic: Story = {
  name: '纵向单条播报',
  args: { items: messages, height: 40, interval: 2800 },
  render: (args) => (
    <div style={{ width: 640, border: '1px solid var(--as-color-border)', padding: '8px 16px' }}>
      <MessageCarousel {...args} />
    </div>
  ),
};
