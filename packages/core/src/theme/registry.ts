import type { ThemeDefinition } from './types';

const registry = new Map<string, ThemeDefinition>();

/** 注册命名主题，使 `<Screen theme="cyber">` 可以按名称解析。 */
export function registerTheme(theme: ThemeDefinition): void {
  registry.set(theme.name, theme);
}

/** 批量注册主题。 */
export function registerThemes(themes: ThemeDefinition[]): void {
  themes.forEach(registerTheme);
}

/** 注销主题。 */
export function unregisterTheme(name: string): void {
  registry.delete(name);
}

/** 按名称查找主题；未注册时返回 undefined。 */
export function getTheme(name: string): ThemeDefinition | undefined {
  return registry.get(name);
}
