import type { ReactNode } from 'react';
import type { BaseComponentProps } from '@atom-screen/core';

export interface ScreenHeaderProps extends BaseComponentProps {
  /** 标题 */
  title: ReactNode;
  /** 头部高度（px，设计稿坐标），默认 84 */
  height?: number;
  /** 左侧插槽内容 */
  left?: ReactNode;
  /** 右侧插槽内容 */
  right?: ReactNode;
  /** 是否显示标题背后装饰线，默认 true */
  showLine?: boolean;
}
