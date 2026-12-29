import type { Meta, StoryObj } from '@storybook/react-vite';
import { Screen } from './Screen';
import type { ThemeDefinition } from '../../theme/types';

/**
 * 演示用主题：core 不依赖 @atom-screen/themes（依赖方向保持 themes 独立），
 * 这里直接内联一个满足 ThemeDefinition 结构的主题对象。
 */
const cyberDemoTheme: ThemeDefinition = {
  name: 'cyber-demo',
  displayName: 'Cyber Demo',
  variables: {
    '--as-color-primary': '#00FFE7',
    '--as-color-secondary': '#FF3E9D',
    '--as-color-background': '#0A0F1E',
    '--as-color-panel': '#101B36',
    '--as-color-border': 'rgba(0, 255, 231, 0.35)',
    '--as-color-text': '#FFFFFF',
    '--as-color-text-secondary': '#7A8CA6',
    '--as-font-family': "'PingFang SC', 'Microsoft YaHei', sans-serif",
    '--as-effect-glow': '0 0 16px rgba(0, 255, 231, 0.6)',
  },
  palette: ['#00FFE7', '#FF3E9D', '#7B61FF', '#FFB13E', '#00FFA3'],
  chart: {
    textColor: '#FFFFFF',
    textSecondaryColor: '#7A8CA6',
    borderColor: 'rgba(0, 255, 231, 0.25)',
    tooltipBackground: 'rgba(10, 15, 30, 0.94)',
  },
};

const demoPanels = (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, padding: 48, height: '100%' }}>
    {Array.from({ length: 6 }).map((_, i) => (
      <div
        key={i}
        style={{
          border: '1px solid var(--as-color-border)',
          background: 'var(--as-color-panel)',
          padding: 24,
          color: 'var(--as-color-text-secondary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        面板 {i + 1}
      </div>
    ))}
  </div>
);

const frame = (args: ScreenProps) => (
  <div style={{ height: '85vh' }}>
    <Screen {...args} />
  </div>
);

type ScreenProps = React.ComponentProps<typeof Screen>;

const meta: Meta<typeof Screen> = {
  title: 'Core/Screen 大屏容器',
  component: Screen,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof Screen>;

export const Contain: Story = {
  name: '等比缩放 contain（默认）',
  args: { width: 1920, height: 1080, fit: 'contain', children: demoPanels },
  render: frame,
};

export const Cover: Story = {
  name: '铺满裁剪 cover',
  args: { width: 1920, height: 1080, fit: 'cover', children: demoPanels },
  render: frame,
};

export const CyberTheme: Story = {
  name: '自定义主题',
  args: {
    width: 1920,
    height: 1080,
    fit: 'contain',
    theme: cyberDemoTheme,
    children: demoPanels,
  },
  render: frame,
};
