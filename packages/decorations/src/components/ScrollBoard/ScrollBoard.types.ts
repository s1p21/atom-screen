import type { ReactNode } from 'react';
import type { BaseComponentProps } from '@atom-screen/core';

export interface ScrollBoardProps extends BaseComponentProps {
  /** 表头列名 */
  header: string[];
  /** 数据行，行内单元格可为任意节点 */
  rows: Array<Array<ReactNode>>;
  /** 列宽权重（flex），与列数对应；缺省等宽 */
  widths?: number[];
  /** 行高（px，设计稿坐标），默认 40 */
  rowHeight?: number;
  /** 除表头外的可视行数，默认 5；数据超过该行数时自动滚动 */
  visibleRows?: number;
  /** 滚动间隔（ms），默认 3000；<=0 关闭自动滚动 */
  interval?: number;
  /** 悬停时暂停滚动，默认 true */
  hoverPause?: boolean;
}
