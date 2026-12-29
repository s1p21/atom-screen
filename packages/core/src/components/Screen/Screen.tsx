import { useMemo, useRef, type CSSProperties } from 'react';
import { useElementSize } from '../../hooks/useElementSize';
import { calculateScale } from '../../scale/calculateScale';
import { ThemeContext } from '../../theme/themeContext';
import { defaultTheme } from '../../theme/defaultTheme';
import { getTheme } from '../../theme/registry';
import type { ThemeDefinition } from '../../theme/types';
import { cx } from '../../utils/cx';
import { ScreenContext, type ScreenContextValue } from './ScreenContext';
import type { ScreenProps } from './Screen.types';
import './Screen.css';

const DEFAULT_DESIGN_WIDTH = 1920;
const DEFAULT_DESIGN_HEIGHT = 1080;

function resolveTheme(theme: string | ThemeDefinition | undefined): ThemeDefinition {
  if (!theme) return defaultTheme;
  if (typeof theme === 'string') {
    const registered = getTheme(theme);
    if (registered) return registered;
    if (import.meta.env?.DEV) {
      console.warn(
        `[AtomScreen] 主题 "${theme}" 未注册，已回落到默认主题；可先调用 registerTheme() 注册。`,
      );
    }
    return defaultTheme;
  }
  return theme;
}

/**
 * 大屏画布容器：内部按设计稿尺寸（默认 1920×1080）布局，
 * 通过 ResizeObserver 监听容器实际尺寸，计算等比缩放并以 CSS Transform 应用。
 * 缩放以容器为基准而非 window，因此支持嵌套与任意宿主布局。
 */
export function Screen({
  width = DEFAULT_DESIGN_WIDTH,
  height = DEFAULT_DESIGN_HEIGHT,
  fit = 'contain',
  background,
  theme,
  className,
  style,
  children,
}: ScreenProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const containerSize = useElementSize(viewportRef);

  const designSize = useMemo(() => ({ width, height }), [width, height]);
  const scale = useMemo(
    () => calculateScale(containerSize, designSize, fit),
    [containerSize, designSize, fit],
  );
  const resolvedTheme = useMemo(() => resolveTheme(theme), [theme]);

  const screenContextValue = useMemo<ScreenContextValue>(
    () => ({ scale, containerSize, designSize, fit, theme: resolvedTheme }),
    [scale, containerSize, designSize, fit, resolvedTheme],
  );
  const themeContextValue = useMemo(() => ({ theme: resolvedTheme }), [resolvedTheme]);

  const canvasStyle = useMemo(() => {
    const { variables } = resolvedTheme;
    return {
      ...variables,
      width: designSize.width,
      height: designSize.height,
      transform: `translate(-50%, -50%) scale(${scale.scale})`,
      background: background ?? variables['--as-color-background'],
    } as CSSProperties;
  }, [resolvedTheme, designSize, scale.scale, background]);

  return (
    <ScreenContext.Provider value={screenContextValue}>
      <div ref={viewportRef} className={cx('atom-screen-viewport', className)} style={style}>
        <ThemeContext.Provider value={themeContextValue}>
          <div className="atom-screen-canvas" style={canvasStyle}>
            {children}
          </div>
        </ThemeContext.Provider>
      </div>
    </ScreenContext.Provider>
  );
}
