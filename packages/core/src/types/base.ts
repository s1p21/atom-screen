import type { CSSProperties, ReactNode } from 'react';

/** 所有 AtomScreen 组件的公共 Props 约定。 */
export interface BaseComponentProps {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}
