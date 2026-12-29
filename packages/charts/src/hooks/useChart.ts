import { useCallback, useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { rafThrottle } from '@atom-screen/core';
import { echartsAdapter } from '../engine/EChartsAdapter';
import type { ChartAdapter, ChartInitOptions, ChartOption } from '../engine/ChartAdapter';

export interface UseChartOptions<TInstance = unknown> {
  /** 自定义图表引擎适配器，缺省使用 ECharts 适配器 */
  adapter?: ChartAdapter<TInstance>;
  /** 初始化参数（引擎相关，如 renderer） */
  init?: ChartInitOptions;
}

export interface UseChartResult<TInstance = unknown> {
  containerRef: RefObject<HTMLDivElement | null>;
  getInstance: () => TInstance | null;
}

/**
 * 统一图表生命周期：init → setOption → resize → dispose。
 * - 实例只创建一次；数据更新走 setOption（默认 merge），避免销毁重建。
 * - 容器尺寸变化时以 rAF 节流 resize，与 Screen 的整体缩放解耦。
 * - 卸载时 dispose，StrictMode 双挂载场景安全。
 */
export function useChart<TInstance = unknown>(
  option: ChartOption,
  { adapter, init }: UseChartOptions<TInstance> = {},
): UseChartResult<TInstance> {
  const containerRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<TInstance | null>(null);
  const optionRef = useRef(option);
  optionRef.current = option;
  const initRef = useRef(init);
  initRef.current = init;
  const adapterRef = useRef<ChartAdapter<TInstance>>(
    adapter ?? (echartsAdapter as unknown as ChartAdapter<TInstance>),
  );

  // 挂载：创建实例并写入初始配置（notMerge），绑定容器尺寸监听
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const activeAdapter = adapterRef.current;
    const instance = activeAdapter.init(element, initRef.current);
    instanceRef.current = instance;
    activeAdapter.setOption(instance, optionRef.current, true);

    const resize = rafThrottle(() => {
      if (instanceRef.current) activeAdapter.resize(instanceRef.current);
    });
    const observer = new ResizeObserver(() => resize());
    observer.observe(element);

    return () => {
      observer.disconnect();
      resize.cancel();
      activeAdapter.dispose(instance);
      instanceRef.current = null;
    };
  }, []);

  // 更新：option 变化时 merge 写入，保留用户交互状态（如 legend 开关）
  useEffect(() => {
    const instance = instanceRef.current;
    if (!instance) return;
    adapterRef.current.setOption(instance, option, false);
  }, [option]);

  const getInstance = useCallback(() => instanceRef.current, []);

  return { containerRef, getInstance };
}
