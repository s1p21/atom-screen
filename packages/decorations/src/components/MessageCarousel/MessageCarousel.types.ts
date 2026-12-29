import type { ReactNode } from 'react';
import type { BaseComponentProps } from '@atom-screen/core';

export interface MessageCarouselProps extends BaseComponentProps {
  /** 轮播消息 */
  items: ReactNode[];
  /** 单条消息高度（px，设计稿坐标），默认 40 */
  height?: number;
  /** 轮播间隔（ms），默认 3500；<=0 关闭 */
  interval?: number;
  /** 悬停时暂停，默认 true */
  hoverPause?: boolean;
}
