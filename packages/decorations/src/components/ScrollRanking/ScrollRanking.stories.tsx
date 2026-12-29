import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollRanking } from './ScrollRanking';
import type { ScrollRankingSkin } from './ScrollRanking.types';

const galleryRanking = [
  { name: '星河园区', value: 96.8 },
  { name: '云海中心', value: 88.5 },
  { name: '光谷基地', value: 81.2 },
  { name: '智慧港湾', value: 75.6 },
  { name: '科创走廊', value: 69.3 },
  { name: '数字枢纽', value: 62.4 },
];

const skins: Array<{ skin: ScrollRankingSkin; label: string }> = [
  { skin: 'classic', label: '经典款' },
  { skin: 'neon', label: '霓虹竞速' },
  { skin: 'mecha', label: '机甲战术' },
  { skin: 'orbit', label: '星轨流光' },
  { skin: 'gold', label: '荣耀金榜' },
  { skin: 'energy', label: '分格能量' },
  { skin: 'holo', label: '全息扫描' },
  { skin: 'ice', label: '冰晶棱光' },
  { skin: 'aurora', label: '极光幻彩' },
];

const meta: Meta<typeof ScrollRanking> = {
  title: 'Decorations/ScrollRanking 滚动排名',
  component: ScrollRanking,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof ScrollRanking>;

const data = [...galleryRanking];

export const Basic: Story = {
  name: '基础（自动轮播）',
  args: {
    items: data,
    sort: true,
    visibleRows: 5,
    interval: 2400,
  },
};

export const AllSkins: Story = {
  name: '全部皮肤（9 款）',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
      {skins.map(({ skin, label }) => (
        <div
          key={skin}
          style={{ border: '1px solid var(--as-color-border)', padding: 16, height: 300 }}
        >
          <div style={{ marginBottom: 8, color: 'var(--as-color-text-secondary)', fontSize: 12 }}>
            {skin} / {label}
          </div>
          <ScrollRanking items={data} skin={skin} sort rowHeight={44} visibleRows={5} interval={0} />
        </div>
      ))}
    </div>
  ),
};
