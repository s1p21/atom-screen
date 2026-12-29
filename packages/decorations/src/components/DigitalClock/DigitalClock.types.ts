import type { BaseComponentProps } from '@atom-screen/core';

export interface DigitalClockProps extends BaseComponentProps {
  /** 受控时间源；缺省时组件内部每秒更新当前时间 */
  value?: Date;
  /** 格式化模板，支持 YYYY / MM / DD / HH / mm / ss，默认 'HH:mm:ss' */
  format?: string;
}
