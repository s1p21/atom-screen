export interface RafThrottledFn<A extends unknown[]> {
  (...args: A): void;
  cancel(): void;
}

/**
 * 基于 requestAnimationFrame 的节流：一帧内多次调用只执行最后一次。
 * 用于 ResizeObserver、滚动等高频事件，避免布局抖动与无谓渲染。
 */
export function rafThrottle<A extends unknown[]>(fn: (...args: A) => void): RafThrottledFn<A> {
  let frame: number | null = null;
  let latestArgs: A | undefined;

  const throttled = (...args: A): void => {
    latestArgs = args;
    if (frame !== null) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      if (latestArgs) fn(...latestArgs);
    });
  };

  throttled.cancel = (): void => {
    if (frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
    latestArgs = undefined;
  };

  return throttled;
}
