import type { BaseComponentProps } from '@atom-screen/core';

export type LoadingVariant = 'ring' | 'dots';

export interface LoadingProps extends BaseComponentProps {
  /** 提示文本 */
  text?: string;
  /** 视觉形态，默认 ring（旋转圆环）；dots 为弹跳圆点 */
  variant?: LoadingVariant;
  /** 尺寸（px），默认 48 */
  size?: number;
}
