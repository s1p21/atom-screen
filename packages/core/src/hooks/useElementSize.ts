import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { rafThrottle } from '../utils/rafThrottle';
import type { Size } from '../scale/types';

/**
 * 监听元素尺寸变化并返回实际渲染尺寸。
 * 基于 ResizeObserver 而非 window resize：容器在嵌套、分栏、全屏切换时都能触发。
 * 高频回调经 rAF 节流，一帧只提交一次尺寸。
 */
export function useElementSize<T extends HTMLElement>(ref: RefObject<T | null>): Size {
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const submit = rafThrottle((width: number, height: number) => {
      setSize((prev) =>
        prev.width === width && prev.height === height ? prev : { width, height },
      );
    });

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      submit(width, height);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      submit.cancel();
    };
  }, [ref]);

  return size;
}
