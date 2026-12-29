/**
 * jsdom 未实现 ResizeObserver，测试环境统一 mock。
 * observe 时同步上报固定尺寸（1024 × 768），使缩放断言可确定性计算。
 */
const MOCK_WIDTH = 1024;
const MOCK_HEIGHT = 768;

class ResizeObserverMock implements ResizeObserver {
  private callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }

  observe(target: Element): void {
    const entry = {
      target,
      contentRect: {
        width: MOCK_WIDTH,
        height: MOCK_HEIGHT,
        top: 0,
        left: 0,
      },
    } as ResizeObserverEntry;
    this.callback([entry], this);
  }

  unobserve(): void {}

  disconnect(): void {}
}

globalThis.ResizeObserver = ResizeObserverMock;

/**
 * jsdom 的 rAF 由内部帧时钟驱动，回调不会在断言前执行。
 * 这里替换为同步调度，使 rAF 节流的尺寸更新确定性生效。
 */
globalThis.requestAnimationFrame = (callback: FrameRequestCallback): number => {
  callback(performance.now());
  return 0;
};

globalThis.cancelAnimationFrame = (): void => {};
