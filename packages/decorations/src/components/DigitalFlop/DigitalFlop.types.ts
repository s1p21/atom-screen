import type { BaseComponentProps } from '@atom-screen/core';

export interface DigitalFlopProps extends BaseComponentProps {
  /** 目标数值 */
  value: number;
  /** 前缀，如货币符号 */
  prefix?: string;
  /** 后缀，如单位 */
  suffix?: string;
  /** 小数位数，默认 0 */
  precision?: number;
  /** 千分位分隔符，默认 ','；传空字符串关闭分组 */
  separator?: string;
  /** 数值滚动动画时长（ms），默认 1000；0 表示直接显示目标值 */
  duration?: number;
}
