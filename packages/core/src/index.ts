// 组件
export { Screen, ScreenContext, useScreenContext } from './components/Screen';
export type { ScreenProps } from './components/Screen/Screen.types';
export type { ScreenContextValue } from './components/Screen/ScreenContext';

// 缩放引擎
export { calculateScale } from './scale/calculateScale';
export { useScreenScale } from './scale/useScreenScale';
export type { ScaleResult, ScreenFit, Size } from './scale/types';

// Hooks
export { useElementSize } from './hooks';

// 主题
export { ThemeProvider } from './theme/ThemeProvider';
export { useTheme, ThemeContext } from './theme/themeContext';
export { registerTheme, registerThemes, unregisterTheme, getTheme } from './theme/registry';
export { defaultTheme } from './theme/defaultTheme';
export type { ThemeDefinition } from './theme/types';

// 工具
export { cx, rafThrottle } from './utils';
export type { RafThrottledFn } from './utils';

// 公共类型
export type { BaseComponentProps } from './types/base';
