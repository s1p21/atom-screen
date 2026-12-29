import { useEffect, useRef, useState } from 'react';

/** easeOutCubic 缓动：起步快、收尾平滑，适合数值滚动。 */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * 数值滚动动画：从当前显示值缓动到目标值。
 * duration <= 0 时直接返回目标值（也便于测试与静态场景）。
 */
export function useCountUp(target: number, duration = 1000): number {
  const [display, setDisplay] = useState(() => (duration <= 0 ? target : 0));
  const displayRef = useRef(display);
  displayRef.current = display;

  useEffect(() => {
    if (duration <= 0) {
      setDisplay(target);
      return;
    }
    const from = displayRef.current;
    if (from === target) return;

    let frame: number | null = null;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(from + (target - from) * easeOutCubic(progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  return display;
}
