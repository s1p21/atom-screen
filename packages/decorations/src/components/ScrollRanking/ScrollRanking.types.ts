import type { BaseComponentProps } from '@atom-screen/core';

/** 排行组件视觉皮肤。classic 为默认款；其余皮肤仅改变视觉，不改数据与交互。 */
export type ScrollRankingSkin =
  | 'classic'
  /** 霓虹竞速：描边序号框 + 双色渐变辉光条 */
  | 'neon'
  /** 机甲战术：等宽字体序号 + 切角渐变条 */
  | 'mecha'
  /** 星轨流光：圆形轨道序号 + 条末光点 */
  | 'orbit'
  /** 荣耀金榜：金色徽标与金框数值 */
  | 'gold'
  /** 分格能量：# 序号 + 分格进度条 */
  | 'energy'
  /** 全息扫描：[N] 序号 + 斜纹扫描条 */
  | 'holo'
  /** 冰晶棱光：冰蓝渐变条 */
  | 'ice'
  /** 极光幻彩：多彩渐变条 */
  | 'aurora';

export interface RankingItem {
  name: string;
  /** 数值：number 用于进度条与排序；string 仅展示 */
  value: number | string;
}

export interface ScrollRankingProps extends BaseComponentProps {
  /** 排名数据（传入顺序即展示顺序） */
  items: RankingItem[];
  /** 视觉皮肤，默认 classic */
  skin?: ScrollRankingSkin;
  /** 是否按数值降序排序后展示，默认 false */
  sort?: boolean;
  /** 行高（px，设计稿坐标），默认 48 */
  rowHeight?: number;
  /** 可视行数，默认 5；数据超过该行数时自动轮播 */
  visibleRows?: number;
  /** 滚动间隔（ms），默认 3000；<=0 关闭 */
  interval?: number;
  /** 是否显示数值进度条（仅 number 值），默认 true */
  bar?: boolean;
  /** 悬停时暂停，默认 true */
  hoverPause?: boolean;
}
