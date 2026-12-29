import { useScreenContext } from '../components/Screen/ScreenContext';
import type { ScaleResult } from './types';

/**
 * 读取当前 Screen 的缩放结果；未处于 Screen 内时返回 null。
 * 供需要在像素层面感知缩放的组件使用（弹窗定位、Canvas 绘制等）。
 */
export function useScreenScale(): ScaleResult | null {
  const context = useScreenContext();
  return context ? context.scale : null;
}
