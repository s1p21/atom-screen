import { init } from 'echarts/core';
import type { EChartsInitOpts, EChartsType } from 'echarts/core';
import type { ChartAdapter, ChartInitOptions, ChartOption } from './ChartAdapter';

/**
 * 默认适配器：基于 echarts/core。
 * 各图表组件按需注册所需模块（charts / components / renderer），保持 tree-shaking。
 */
export const echartsAdapter: ChartAdapter<EChartsType> = {
  name: 'echarts',
  init(element, options?: ChartInitOptions) {
    const { renderer = 'canvas', theme, ...rest } = options ?? {};
    return init(element, theme, { renderer, ...rest } as EChartsInitOpts);
  },
  setOption(instance, option: ChartOption, notMerge = false) {
    instance.setOption(option as Parameters<EChartsType['setOption']>[0], { notMerge });
  },
  resize(instance) {
    instance.resize();
  },
  dispose(instance) {
    instance.dispose();
  },
};
