# atom-screen

AtomScreen 是原子站旗下的一款基于 React 的大屏可视化组件库，提供丰富的数据展示组件、图表组件、装饰组件、布局系统和主题配置能力，帮助开发者快速构建数据驾驶舱、业务监控大屏及数字孪生可视化应用。

AtomScreen 不只是 ECharts 的 React 封装，而是一套完整的大屏开发基础设施：图表负责数据展示，装饰组件负责视觉效果，Screen 负责画布尺寸与缩放，Theme 负责统一视觉规范，Template 负责业务场景组合。

## 技术栈

React 19 · TypeScript · Vite · pnpm Monorepo · ECharts 6（适配层）· CSS Variables + CSS Modules · Vitest · Storybook（规划中）· Changesets · GitHub Actions

## 仓库结构

```
atom-screen/
├── packages/
│   ├── core/           # 核心引擎：Screen 缩放容器、主题上下文、共享 hooks
│   ├── charts/         # 图表体系：引擎适配层 + 统一生命周期的图表组件
│   ├── decorations/    # 装饰组件：BorderBox 等大屏视觉元素
│   └── themes/         # 主题系统：Design Tokens、内置预设、CSS 变量映射
├── apps/
│   └── playground/     # 在线演示（大屏示例 + 主题切换）
├── internal/
│   ├── tsconfig/       # 共享 TypeScript 配置
│   └── eslint-config/  # 共享 ESLint 扁平配置
└── .github/workflows/  # CI：lint → typecheck → test → build
```

包依赖关系：`charts` / `decorations` 依赖 `core`；`themes` 完全独立（零运行时依赖），
与 core 通过结构化类型解耦。core 不依赖任何图表引擎，替换 ECharts 时布局与装饰体系无需重写。

## 快速开始

```bash
# 安装
pnpm add @atom-screen/core @atom-screen/charts @atom-screen/decorations @atom-screen/themes

# 本地开发
pnpm install
pnpm dev             # 启动 playground 演示（四视图：驾驶舱/组件画廊/滚动表格/数据图表）
pnpm storybook       # 启动 Storybook 组件文档站
pnpm build           # 构建所有包
pnpm test            # 运行单元测试
pnpm lint            # ESLint
pnpm typecheck       # TypeScript 类型检查
```

## 使用示例

```tsx
import { Screen, registerThemes } from '@atom-screen/core';
import { BarChart } from '@atom-screen/charts';
import { BorderBox } from '@atom-screen/decorations';
import { builtinThemes, toThemeDefinition } from '@atom-screen/themes';
import '@atom-screen/themes/styles/base.css';

registerThemes(Object.values(builtinThemes).map(toThemeDefinition));

export default function Dashboard() {
  return (
    <Screen width={1920} height={1080} fit="contain" theme="cyber">
      <BorderBox type="corner">
        <BarChart
          data={[{ month: '1月', output: 820 }, { month: '2月', output: 932 }]}
          xField="month"
          yField="output"
          seriesName="产能"
        />
      </BorderBox>
    </Screen>
  );
}
```

- **Screen**：内部按设计稿尺寸布局，基于容器（ResizeObserver）计算等比缩放，
  支持 `contain` / `cover` / `width` / `height` 四种适配模式，可嵌套、可局部使用。
- **主题**：`dark` / `cyber` / `blue` 内置预设，切换时同步更新 CSS 变量与图表配色；
  自定义主题只需满足 `ThemeConfig` 结构，见 [packages/themes](packages/themes/README.md)。
- **图表**：统一 `init / setOption / resize / dispose` 生命周期，ECharts 按需注册，
  组件可脱离 Screen 独立使用，见 [packages/charts](packages/charts/README.md)。
- **装饰**：边框 / 装饰线 / 数字翻牌 / 滚动表格 / 滚动排名 / 时钟 / 加载动画，
  见 [packages/decorations](packages/decorations/README.md)。

### 当前组件

| 包 | 组件 |
| --- | --- |
| charts | `BarChart` · `LineChart`（阶梯/极值标记）· `PieChart`（玫瑰图）· `GaugeChart` · `RadarChart` |
| decorations | `BorderBox` · `Decoration` · `DigitalFlop` · `ScrollBoard` · `ScrollRanking`（8 种皮肤）· `DigitalClock` · `Loading` · `Marquee` · `MessageCarousel` · `ScreenTabs` · `ScreenHeader` · `PanelTitle` |

> 发布初期各包版本为 0.x，API 可能调整；组件按需引入样式：
> `@atom-screen/core/style.css` 等。

## 路线图

| 阶段 | 内容 | 状态 |
| --- | --- | --- |
| P1 工程基础 | Monorepo / Vite / ESLint / Vitest / CI | ✅ 完成 |
| P2 核心引擎 | Screen 缩放容器 / 主题上下文 / 单元测试 | ✅ 完成 |
| P3 基础组件 | BorderBox / BarChart 参考实现 | ✅ 首批完成 |
| P4 图表体系 | Line / Pie / Gauge / Rank 等组件矩阵 | 🔜 进行中 |
| P5 文档与发布 | Storybook / Playground 完善 / npm 发布 | ⏳ 规划中 |
| P6 高级能力 | 数据模板 / 拖拽布局 / 数字孪生 / 飞线地图 | ⏳ 规划中 |

## License

[MIT](LICENSE)
