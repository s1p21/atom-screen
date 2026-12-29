import type { ReactNode } from 'react';
import type { BaseComponentProps } from '@atom-screen/core';

export interface MarqueeProps extends BaseComponentProps {
  /** 滚动内容项 */
  items: ReactNode[];
  /** 滚动速度（px/s），默认 40 */
  speed?: number;
  /** 悬停时暂停，默认 true */
  hoverPause?: boolean;
  /** 淡出遮罩边缘，默认 true */
  fade?: boolean;
}
