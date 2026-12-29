# @atom-screen/themes

AtomScreen 主题系统：Design Tokens、内置主题预设与 CSS 变量映射。

本包完全独立（零运行时依赖），与 `@atom-screen/core` 通过结构化类型解耦——
主题预设不需要依赖 core，core 也不感知具体主题实现。

## 使用

```tsx
import { Screen, registerThemes } from '@atom-screen/core';
import { builtinThemes, toThemeDefinition } from '@atom-screen/themes';
import '@atom-screen/themes/styles/base.css';

// 方式一：注册后按名称使用
registerThemes(Object.values(builtinThemes).map(toThemeDefinition));
<Screen theme="cyber">...</Screen>

// 方式二：直接传入主题定义
const cyber = toThemeDefinition(builtinThemes.cyber);
<Screen theme={cyber}>...</Screen>
```

## 内置预设

| 名称     | 说明                     |
| -------- | ------------------------ |
| `dark`   | 深色科技风（默认）       |
| `cyber`  | 赛博朋克霓虹风           |
| `blue`   | 经典深蓝（政务/企业风）  |

## 自定义主题

实现 `ThemeConfig` 结构后调用 `toThemeDefinition` 即可接入：

```ts
import { palette, glow } from '@atom-screen/themes';

const myTheme: ThemeConfig = {
  name: 'my-theme',
  colors: { primary: palette.teal /* ... */ },
  typography: { fontFamily: fontFamilyFallback, /* ... */ },
  effects: { glow: glow(palette.teal), panelShadow: 'none' },
  chartPalette: [palette.teal, palette.cyan],
};
```

所有 CSS 变量以 `--as-` 为前缀，完整命名见 `src/themeToVariables.ts` 与 `styles/base.css`。
