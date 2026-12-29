import type { ReactNode } from 'react';
import type { BaseComponentProps } from '@atom-screen/core';

export interface PanelTitleProps extends BaseComponentProps {
  /** 标题文本 */
  title: ReactNode;
  /** 右侧徽标内容（如 “实时数据”），与 live 二选一或同时使用 */
  badge?: ReactNode;
  /** 传入文本时渲染脉冲点 + 文本的 LIVE 徽标 */
  live?: string;
  /** 是否显示左侧强调条，默认 true */
  accent?: boolean;
}
