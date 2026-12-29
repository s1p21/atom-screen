import type { BaseComponentProps } from '@atom-screen/core';

export type DecorationType =
  /** 双段线 + 中心光点，适合标题两侧 */
  | 'line'
  /** 胶囊流动条，适合进度/状态条装饰 */
  | 'capsule'
  /** 中心十字光标 */
  | 'plus';

export interface DecorationProps extends BaseComponentProps {
  /** 装饰形态，默认 line */
  type?: DecorationType;
  /** 装饰色，缺省读取主题 --as-color-primary */
  color?: string;
  /** 是否启用动效，默认 true */
  animated?: boolean;
  /** 动画周期（秒），默认 3 */
  duration?: number;
}
