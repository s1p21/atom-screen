import type { BaseComponentProps } from '../../types/base';
import type { ScreenFit } from '../../scale/types';
import type { ThemeDefinition } from '../../theme/types';

export interface ScreenProps extends BaseComponentProps {
  /** 设计稿宽度（px），默认 1920 */
  width?: number;
  /** 设计稿高度（px），默认 1080 */
  height?: number;
  /** 适配模式，默认 contain（等比缩放、完整显示、留白居中） */
  fit?: ScreenFit;
  /** 画布背景色，缺省读取主题的 --as-color-background */
  background?: string;
  /** 主题定义或已注册的主题名，缺省使用内置默认主题 */
  theme?: string | ThemeDefinition;
}
