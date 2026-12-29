import type { BaseComponentProps } from '@atom-screen/core';

/** 边框视觉类型。 */
export type BorderBoxType =
  /** 四角描边 + 扫光动画（经典大屏风格） */
  | 'corner'
  /** 完整描边 + 呼吸发光 */
  | 'frame'
  /** 底部强调线 + 流光 */
  | 'line';

export interface BorderBoxProps extends BaseComponentProps {
  /** 边框视觉类型，默认 corner */
  type?: BorderBoxType;
  /** 强调色，缺省读取主题 --as-color-primary */
  color?: string;
  /** 背景色，缺省读取主题 --as-color-panel */
  background?: string;
  /** 是否启用动效，默认 true */
  animated?: boolean;
  /** 动画周期（秒），默认 3 */
  duration?: number;
}
