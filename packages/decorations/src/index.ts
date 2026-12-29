// 组件
export { BorderBox } from './components/BorderBox';
export type { BorderBoxProps, BorderBoxType } from './components/BorderBox/BorderBox.types';
export { Decoration } from './components/Decoration';
export type { DecorationProps, DecorationType } from './components/Decoration/Decoration.types';
export { DigitalFlop } from './components/DigitalFlop';
export { useCountUp } from './components/DigitalFlop/useCountUp';
export type { DigitalFlopProps } from './components/DigitalFlop/DigitalFlop.types';
export { ScrollBoard } from './components/ScrollBoard';
export type { ScrollBoardProps } from './components/ScrollBoard/ScrollBoard.types';
export { ScrollRanking } from './components/ScrollRanking';
export type {
  RankingItem,
  ScrollRankingProps,
  ScrollRankingSkin,
} from './components/ScrollRanking/ScrollRanking.types';
export { DigitalClock } from './components/DigitalClock';
export type { DigitalClockProps } from './components/DigitalClock/DigitalClock.types';
export { Loading } from './components/Loading';
export type { LoadingProps, LoadingVariant } from './components/Loading/Loading.types';

// 导航与动态展示
export { Marquee } from './components/Marquee';
export type { MarqueeProps } from './components/Marquee/Marquee.types';
export { MessageCarousel } from './components/MessageCarousel';
export type { MessageCarouselProps } from './components/MessageCarousel/MessageCarousel.types';
export { ScreenTabs } from './components/ScreenTabs';
export type { ScreenTabItem, ScreenTabsProps } from './components/ScreenTabs/ScreenTabs.types';

// 布局与容器
export { ScreenHeader } from './components/ScreenHeader';
export type { ScreenHeaderProps } from './components/ScreenHeader/ScreenHeader.types';
export { PanelTitle } from './components/PanelTitle';
export type { PanelTitleProps } from './components/PanelTitle/PanelTitle.types';

// Hooks 与工具
export { useCarousel } from './hooks';
export { formatNumber, formatTime } from './utils';
