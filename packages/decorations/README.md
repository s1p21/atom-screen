# @atom-screen/decorations

AtomScreen 装饰组件体系：大屏边框、装饰元素、数据动效组件。

实现约定：

- 静态视觉用 **SVG + CSS** 描绘（易定制、易嵌套内容），避免全量 Canvas。
- 动效优先 **CSS Animation**，数值滚动用 rAF（`useCountUp`），列表轮播共享 `useCarousel`。
- 颜色缺省跟随主题 CSS 变量（`--as-*`），组件级属性可覆盖。
- 不绑定 Screen：脱离大屏环境也可单独在普通页面使用。

## 组件一览

| 组件 | 说明 | 关键 Props |
| --- | --- | --- |
| `BorderBox` | 面板边框（corner / frame / line） | `type` `color` `background` `animated` `duration` |
| `Decoration` | 装饰线条（line / capsule / plus） | `type` `color` `animated` |
| `DigitalFlop` | 数字翻牌器（缓动滚动 + 千分位） | `value` `precision` `separator` `prefix` `suffix` `duration` |
| `ScrollBoard` | 滚动数据表格（表头固定 + 无缝轮播） | `header` `rows` `widths` `rowHeight` `visibleRows` `interval` `hoverPause` |
| `ScrollRanking` | 滚动排名（8 种皮肤 + 序号徽标 + 进度条） | `items` `skin` `sort` `bar` `rowHeight` `visibleRows` `interval` |
| `DigitalClock` | 数字时钟（每秒自更新或受控） | `value` `format`（YYYY/MM/DD/HH/mm/ss） |
| `Loading` | 加载动画（ring / dots） | `variant` `size` `text` |
| `Marquee` | 公告跑马灯（横向无缝循环，速度自适应） | `items` `speed` `hoverPause` `fade` |
| `MessageCarousel` | 动态消息轮播（纵向单条播报） | `items` `height` `interval` `hoverPause` |
| `ScreenTabs` | 业务切换标签（受控/非受控） | `items` `activeKey` `defaultActiveKey` `onChange` |
| `ScreenHeader` | 大屏顶部标题头（中央标题 + 装饰线 + 左右插槽） | `title` `left` `right` `height` `showLine` |
| `PanelTitle` | 区块标题条（强调条 + LIVE 徽标） | `title` `badge` `live` `accent` |

## 滚动排行皮肤

`ScrollRanking` 通过 `skin` 属性切换视觉皮肤（参考 Leaf Screen 的变体组织思路）：

| skin | 效果 |
| --- | --- |
| `classic`（默认） | 方角序号徽标 + 主题渐变条 |
| `neon` | 霓虹竞速：描边序号 + 双色渐变辉光条 |
| `mecha` | 机甲战术：等宽序号 + 切角渐变条 |
| `orbit` | 星轨流光：圆形轨道序号 + 条末光点 |
| `gold` | 荣耀金榜：金色徽标与金框数值 |
| `energy` | 分格能量：# 序号 + 分格进度条 |
| `holo` | 全息扫描：[N] 序号 + 斜纹扫描条 |
| `ice` | 冰晶棱光：冰蓝渐变条 |
| `aurora` | 极光幻彩：多彩渐变条 |

皮肤由 `data-skin` 属性驱动纯 CSS 实现——自定义皮肤只需编写
`.ranking[data-skin='xxx']` 样式或直接传 `className`，不改数据流与交互。

## 使用示例

```tsx
import { DigitalFlop, ScrollRanking, Decoration } from '@atom-screen/decorations';

<DigitalFlop value={125680} prefix="¥" suffix="万元" />

<ScrollRanking
  items={[
    { name: '华东节点', value: 98.2 },
    { name: '华北节点', value: 96.7 },
  ]}
  sort
/>

<Decoration type="line" />
```

## 路线图

DecorationTitle、FlylineChart（飞线）、WaterLevel（水位图）、ProgressWall
