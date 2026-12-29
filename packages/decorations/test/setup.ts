/**
 * jsdom 未实现 ResizeObserver，测试环境提供空实现。
 * 只保证引用组件（如 Marquee 测量内容宽度）不崩溃；
 * 不主动触发回调，尺寸保持 0，动画默认关闭，行为确定。
 */
class ResizeObserverMock {
  observe(): void {}

  unobserve(): void {}

  disconnect(): void {}
}

globalThis.ResizeObserver =
  globalThis.ResizeObserver ?? (ResizeObserverMock as unknown as typeof ResizeObserver);
