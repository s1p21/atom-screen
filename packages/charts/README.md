# @atom-screen/charts

AtomScreen 图表体系：引擎适配层 + 统一生命周期的图表组件。

## 架构

```
charts/
├── engine/     # 引擎适配层（ChartAdapter 接口 + ECharts 实现）
├── hooks/      # useChart 生命周期 / useChartTheme 主题配色
└── components/ # 图表组件（统一 Props 约定）
```

- **适配层解耦**：AtomScreen 通过 `ChartAdapter`（init / setOption / resize / dispose）
  与图表引擎交互。ECharts 是默认实现，替换引擎只需新增 Adapter，组件层不变。
- **按需注册**：ECharts 基于 `echarts/core`，各图表只注册自身所需模块，避免全量引入。
- **统一生命周期**：`useChart` 保证实例只创建一次，数据更新走 `setOption`（merge），
  容器尺寸变化时 rAF 节流 `resize`，卸载时 `dispose`。
- **主题联动**：组件默认消费 Screen / ThemeProvider 提供的主题色板；
  也可用 `theme` 属性单独覆盖。脱离主题上下文时回落内置深色配色。

## 组件一览

| 组件 | 说明 | 关键 Props |
| --- | --- | --- |
| `BarChart` | 柱状图（单/多系列/横向排名） | `data` `xField` `yField` `seriesName` `horizontal` `barMaxWidth` `radius` |
| `LineChart` | 折线图（平滑/阶梯/面积/极值标记） | `data` `xField` `yField` `smooth` `step` `showExtremes` `area` |
| `PieChart` | 饼图/环形图/玫瑰图 | `data` `nameField` `valueField` `ring` `rose` `radius` |
| `GaugeChart` | 仪表盘（进度环风格） | `value` `max` `name` `unit` `precision` |
| `RadarChart` | 雷达图（多维对比，半透明填充） | `indicators` `series` `area` |
| `FunnelChart` | 漏斗图（转化/流转分析） | `data` `nameField` `valueField` `order` |

通用约定：`height` 控制容器高度、`animation` 开关动画、`theme` 单独覆盖主题、
`onDataClick` 数据点击回调。

## 使用

```tsx
import { LineChart } from '@atom-screen/charts';

<LineChart
  data={[{ time: '08:00', inbound: 320, outbound: 240 }]}
  xField="time"
  yField={['inbound', 'outbound']}
  area
/>
```

## 新增图表组件

1. 在 `components/<Name>/` 下按标准结构建目录（组件 / 类型 / Option 构建 / 单测）。
2. 按需注册 echarts 模块（`use([...])`，注意与 React Hook 区分的 eslint 注释）。
3. 用 `useChart` 管理生命周期，用 `useChartTheme` 取主题配色；Option 构建器保持纯函数并配套单测。
