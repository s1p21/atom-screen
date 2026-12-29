import { useEffect, useRef, useState } from 'react';

export interface UseCarouselOptions {
  /** 列表总条数 */
  count: number;
  /** 是否启用滚动（数据超过可视行数时开启） */
  enabled: boolean;
  /** 每次滚动的距离（px，通常为一行高度） */
  rowHeight: number;
  /** 滚动间隔（ms），默认 3000；<=0 时关闭 */
  interval?: number;
  /** 暂停滚动（如鼠标悬停时） */
  paused?: boolean;
  /** 单次滚动动画时长（ms），默认 500 */
  duration?: number;
}

export interface UseCarouselResult {
  /** 当前起始索引 */
  startIndex: number;
  /** 列表 Y 轴偏移（px） */
  offset: number;
  /** 是否处于滚动动画中 */
  animating: boolean;
}

/**
 * 大屏列表无缝轮播：interval 触发 → 带动画上移一行 → 无动画复位并前进索引。
 * 复位后的 transform 与动画终点重合，视觉上无缝衔接。
 */
export function useCarousel({
  count,
  enabled,
  rowHeight,
  interval = 3000,
  paused = false,
  duration = 500,
}: UseCarouselOptions): UseCarouselResult {
  const [startIndex, setStartIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [animating, setAnimating] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled || paused || interval <= 0 || count <= 1) return;

    const timer = window.setInterval(() => {
      setAnimating(true);
      setOffset(-rowHeight);
      resetTimer.current = window.setTimeout(() => {
        setAnimating(false);
        setOffset(0);
        setStartIndex((index) => (index + 1) % count);
      }, duration + 50);
    }, interval);

    return () => {
      window.clearInterval(timer);
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    };
  }, [enabled, paused, interval, count, rowHeight, duration]);

  // 关闭滚动时归位
  useEffect(() => {
    if (!enabled) {
      setStartIndex(0);
      setOffset(0);
      setAnimating(false);
    }
  }, [enabled]);

  return { startIndex, offset, animating };
}
