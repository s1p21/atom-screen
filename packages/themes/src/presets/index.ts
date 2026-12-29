import type { ThemeConfig } from '../types';
import { blueTheme } from './blue';
import { cyberTheme } from './cyber';
import { darkTheme } from './dark';

/** 内置主题预设集合，key 为主题名。 */
export const builtinThemes: Record<string, ThemeConfig> = {
  dark: darkTheme,
  cyber: cyberTheme,
  blue: blueTheme,
};

export { blueTheme, cyberTheme, darkTheme };
