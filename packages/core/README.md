# @atom-screen/core

AtomScreen 核心引擎：大屏画布缩放（Screen）、主题上下文（Theme）、共享 Hooks 与工具。

core 不依赖任何具体图表引擎或业务组件——它是被其他包依赖的地基。

## Screen 大屏容器

```tsx
import { Screen } from '@atom-screen/core';

<Screen width={1920} height={1080} fit="contain" theme="cyber">
  <Dashboard />
</Screen>
```

- 内部按设计稿尺寸布局，基于 **容器**（ResizeObserver）而非 `window` 计算等比缩放，
  以 CSS Transform 应用，支持嵌套与任意宿主布局。
- `fit` 支持四种模式：`contain`（默认，完整显示）/ `cover`（铺满裁剪）/ `width` / `height`。
- 主题变量写入画布根节点，子组件通过 CSS 变量 / `useTheme()` 消费。
- 图表自身容器变化由图表负责 resize，与 Screen 的整体缩放互不干涉。

## 主题

```tsx
import { registerThemes, useTheme } from '@atom-screen/core';
import { builtinThemes, toThemeDefinition } from '@atom-screen/themes';

// 注册后按名称使用
registerThemes(Object.values(builtinThemes).map(toThemeDefinition));
<Screen theme="cyber">...</Screen>

// 或直接传入主题对象
<Screen theme={toThemeDefinition(builtinThemes.blue)}>...</Screen>
```

`ThemeDefinition` 是最小结构（`name` + `variables` + 可选 `palette`/`chart`），
自定义主题无需依赖 themes 包。

## 独立使用

所有能力都不强制依赖 Screen：`ThemeProvider`、`useElementSize`、`calculateScale`、
`rafThrottle`、`cx` 均可在普通 React 页面单独使用。

## API 速览

| 导出 | 说明 |
| --- | --- |
| `<Screen>` | 大屏画布容器 + 缩放引擎 + 主题挂载 |
| `calculateScale(container, design, fit)` | 纯函数缩放计算 |
| `useScreenScale()` / `useScreenContext()` | 在 Screen 内读取缩放结果 / 完整上下文 |
| `<ThemeProvider>` / `useTheme()` | 独立主题上下文 |
| `registerTheme(s)` / `getTheme` / `unregisterTheme` | 命名主题注册表 |
| `useElementSize(ref)` | ResizeObserver 尺寸监听（rAF 节流） |
| `rafThrottle` / `cx` | 共享工具 |
