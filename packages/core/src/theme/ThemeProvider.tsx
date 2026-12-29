import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { ThemeContext } from './themeContext';
import { defaultTheme } from './defaultTheme';
import type { ThemeDefinition } from './types';

export interface ThemeProviderProps {
  /** 主题定义，缺省使用内置默认主题 */
  theme?: ThemeDefinition;
  children?: React.ReactNode;
}

/**
 * 向子树提供主题定义，并把主题变量写入包裹节点的 CSS 自定义属性。
 * 不依赖 Screen：普通 React 页面中也可以单独使用，
 * 让图表 / 装饰组件脱离大屏场景时仍能跟随主题。
 */
export function ThemeProvider({ theme = defaultTheme, children }: ThemeProviderProps) {
  const value = useMemo(() => ({ theme }), [theme]);
  const style = useMemo(() => theme.variables as CSSProperties, [theme]);

  return (
    <ThemeContext.Provider value={value}>
      <div className="atom-theme-root" style={style}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
