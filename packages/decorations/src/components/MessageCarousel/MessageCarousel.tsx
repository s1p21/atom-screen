import { useState } from 'react';
import { cx } from '@atom-screen/core';
import { useCarousel } from '../../hooks/useCarousel';
import type { MessageCarouselProps } from './MessageCarousel.types';
import styles from './MessageCarousel.module.css';

const SCROLL_DURATION = 500;

/** 动态消息轮播：纵向单条滚动播报，适合公告、告警播报、动态流。 */
export function MessageCarousel({
  items,
  height = 40,
  interval = 3500,
  hoverPause = true,
  className,
  style,
  children,
}: MessageCarouselProps) {
  const [paused, setPaused] = useState(false);
  const count = items.length;
  const enabled = count > 1 && interval > 0;

  const { startIndex, offset, animating } = useCarousel({
    count,
    enabled,
    rowHeight: height,
    interval,
    paused,
    duration: SCROLL_DURATION,
  });

  return (
    <div
      className={cx(styles.carousel, className)}
      style={{ height, ...style }}
      onMouseEnter={hoverPause && enabled ? () => setPaused(true) : undefined}
      onMouseLeave={hoverPause && enabled ? () => setPaused(false) : undefined}
    >
      <div
        className={styles.rows}
        style={{
          transform: `translateY(${-(startIndex * height) + offset}px)`,
          transition: animating ? `transform ${SCROLL_DURATION}ms linear` : 'none',
        }}
      >
        {items.map((item, index) => (
          <div key={index} className={styles.item} style={{ height }}>
            {item}
          </div>
        ))}
        {count === 0 && <div className={styles.empty} style={{ height }}>暂无消息</div>}
      </div>
      {children}
    </div>
  );
}
