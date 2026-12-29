import { createContext, useContext } from 'react';
import { defaultTheme } from './defaultTheme';
import type { ThemeDefinition } from './types';

export interface ThemeContextValue {
  theme: ThemeDefinition;
}

export const ThemeContext = createContext<ThemeContextValue>({ theme: defaultTheme });

/**
 * 读取当前主题；未处于 ThemeProvider / Screen 内时返回内置默认主题。
 * 图表组件据此取色，因此脱离大屏环境仍可独立使用。
 */
export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
