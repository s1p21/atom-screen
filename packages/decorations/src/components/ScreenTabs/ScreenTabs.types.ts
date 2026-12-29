import type { ReactNode } from 'react';
import type { BaseComponentProps } from '@atom-screen/core';

export interface ScreenTabItem {
  key: string;
  label: ReactNode;
}

export interface ScreenTabsProps extends BaseComponentProps {
  /** 标签项 */
  items: ScreenTabItem[];
  /** 受控激活 key */
  activeKey?: string;
  /** 非受控初始激活 key，默认第一项 */
  defaultActiveKey?: string;
  /** 切换回调 */
  onChange?: (key: string) => void;
}
