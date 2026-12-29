import type { ScaleResult, ScreenFit, Size } from './types';

function safeDivide(a: number, b: number): number {
  // 尺寸为 0 时（尚未测量或不可见），返回 0 让画布先隐藏而非报错
  return b > 0 ? a / b : 0;
}

/**
 * 根据容器尺寸、设计稿尺寸与适配模式计算等比缩放系数。
 * 以容器为基准（而非 window.innerWidth），保证 Screen 可嵌套、可局部使用。
 */
export function calculateScale(
  container: Size,
  design: Size,
  fit: ScreenFit = 'contain',
): ScaleResult {
  const scaleX = safeDivide(container.width, design.width);
  const scaleY = safeDivide(container.height, design.height);

  let scale: number;
  switch (fit) {
    case 'cover':
      scale = Math.max(scaleX, scaleY);
      break;
    case 'width':
      scale = scaleX;
      break;
    case 'height':
      scale = scaleY;
      break;
    case 'contain':
    default:
      scale = Math.min(scaleX, scaleY);
      break;
  }

  const scaledWidth = design.width * scale;
  const scaledHeight = design.height * scale;

  return {
    scaleX,
    scaleY,
    scale,
    offsetLeft: (container.width - scaledWidth) / 2,
    offsetTop: (container.height - scaledHeight) / 2,
  };
}
