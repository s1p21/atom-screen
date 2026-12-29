/** 大屏适配模式。 */
export type ScreenFit =
  /** 等比缩放，完整显示（留白居中），常规大屏默认 */
  'contain'
  /** 等比缩放，铺满容器（溢出裁剪），全屏展示 */
  | 'cover'
  /** 按容器宽度缩放，高度方向可能溢出或留白 */
  | 'width'
  /** 按容器高度缩放 */
  | 'height';

export interface Size {
  width: number;
  height: number;
}

export interface ScaleResult {
  /** 容器宽 / 设计稿宽 */
  scaleX: number;
  /** 容器高 / 设计稿高 */
  scaleY: number;
  /** fit 模式下实际应用的等比缩放系数 */
  scale: number;
  /** 画布相对容器的水平留白偏移（px，居中布局） */
  offsetLeft: number;
  /** 画布相对容器的垂直留白偏移（px，居中布局） */
  offsetTop: number;
}
