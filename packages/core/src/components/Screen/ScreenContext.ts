import { createContext, useContext } from 'react';
import type { ScaleResult, ScreenFit, Size } from '../../scale/types';
import type { ThemeDefinition } from '../../theme/types';

export interface ScreenContextValue {
  /** 当前缩放结果：等比系数与留白偏移 */
  scale: ScaleResult;
  /** 视口容器实际尺寸（px） */
  containerSize: Size;
  /** 设计稿尺寸（px） */
  designSize: Size;
  fit: ScreenFit;
  /** 当前生效主题 */
  theme: ThemeDefinition;
}

export const ScreenContext = createContext<ScreenContextValue | null>(null);

/**
 * 读取 Screen 上下文；未处于 Screen 内时返回 null。
 * 组件据此保持独立性——不依赖 Screen 也能单独在普通页面使用。
 */
export function useScreenContext(): ScreenContextValue | null {
  return useContext(ScreenContext);
}
