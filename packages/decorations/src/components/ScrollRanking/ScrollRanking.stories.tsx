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

const skins: Array<{ skin: ScrollRankingSkin; code: string; label: string }> = [
  { skin: 'classic', code: 'CLASSIC', label: '经典款' },
  { skin: 'neon', code: 'NEON', label: '霓虹竞速' },
  { skin: 'mecha', code: 'MECHA', label: '机甲战术' },
  { skin: 'orbit', code: 'ORBIT', label: '星轨流光' },
  { skin: 'gold', code: 'GOLD', label: '荣耀金榜' },
  { skin: 'energy', code: 'ENERGY', label: '分格能量' },
  { skin: 'holo', code: 'HOLO', label: '全息扫描' },
  { skin: 'ice', code: 'ICE', label: '冰晶棱光' },
  { skin: 'aurora', code: 'AURORA', label: '极光幻彩' },
];

/** 皮肤卡片 chrome：■ CODE / 中文 + 右上 LIVE 徽标（对齐 Leaf Screen 卡片版式）。 */
function SkinCard({ skin, code, label }: { skin: ScrollRankingSkin; code: string; label: string }) {
  return (
    <div
      style={{
        border: '1px solid var(--as-color-border)',
        borderRadius: 8,
        background: 'rgba(6, 21, 47, 0.45)',
        padding: '14px 16px 16px',
        height: 300,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
          paddingBottom: 10,
          borderBottom: '1px solid rgba(139, 167, 199, 0.14)',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            letterSpacing: 2,
            color: 'var(--as-color-text-secondary)',
          }}
        >
          <i
            aria-hidden="true"
            style={{
              width: 6,
              height: 6,
              borderRadius: 1,
              background: 'var(--as-color-primary)',
              boxShadow: '0 0 5px var(--as-color-primary)',
            }}
          />
          {code} / {label}
        </span>
        <span style={{ fontSize: 11, letterSpacing: 3, color: 'var(--as-color-primary)', opacity: 0.8 }}>
          LIVE
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ScrollRanking items={[...galleryRanking]} skin={skin} sort rowHeight={44} visibleRows={5} interval={0} />
      </div>
    </div>
  );
}

const meta: Meta<typeof ScrollRanking> = {
  title: 'Decorations/ScrollRanking 滚动排名',
  component: ScrollRanking,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof ScrollRanking>;

export const Basic: Story = {
  name: '基础（自动轮播）',
  args: {
    items: [...galleryRanking],
    sort: true,
    visibleRows: 5,
    interval: 2400,
  },
};

/** 产品化页面：hero + 九款皮肤矩阵。 */
export const AllSkins: Story = {
  name: '全部皮肤（9 款）',
  render: () => (
    <div style={{ background: '#02060f', minHeight: '100vh', padding: '40px 48px' }}>
      <header style={{ textAlign: 'center', marginBottom: 36 }}>
        <h1
          style={{
            margin: 0,
            fontSize: 32,
            letterSpacing: 12,
            color: 'var(--as-color-primary)',
            textShadow: 'var(--as-effect-glow)',
          }}
        >
          滚动排行 · 全部皮肤
        </h1>
        <p style={{ marginTop: 12, color: 'var(--as-color-text-secondary)', fontSize: 14, letterSpacing: 2 }}>
          data-skin 属性驱动 · 纯 CSS 变体 · 自定义皮肤只需编写 [data-skin='xxx'] 样式
        </p>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            marginTop: 14,
            padding: '3px 14px',
            borderRadius: 999,
            border: '1px solid var(--as-color-border)',
            fontSize: 12,
            color: 'var(--as-color-primary)',
          }}
        >
          共 9 款
        </span>
      </header>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {skins.map(({ skin, code, label }) => (
          <SkinCard key={skin} skin={skin} code={code} label={label} />
        ))}
      </div>
    </div>
  ),
};
