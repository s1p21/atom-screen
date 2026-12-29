export interface ChartOption {
  [key: string]: unknown;
}

export interface ChartInitOptions {
  /** 主题名或主题对象，透传给具体引擎 */
  theme?: string | Record<string, unknown>;
  renderer?: 'canvas' | 'svg';
  [key: string]: unknown;
}

/**
 * 图表引擎适配接口：init / setOption / resize / dispose 四个核心生命周期。
 * AtomScreen 不绑定具体图表引擎——替换引擎时只需提供新的 Adapter 实现，
 * 图表组件与 useChart 生命周期保持不变。
 */
export interface ChartAdapter<TInstance = unknown> {
  name: string;
  init(element: HTMLElement, options?: ChartInitOptions): TInstance;
  setOption(instance: TInstance, option: ChartOption, notMerge?: boolean): void;
  resize(instance: TInstance): void;
  dispose(instance: TInstance): void;
}
