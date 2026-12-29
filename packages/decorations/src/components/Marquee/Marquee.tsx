import { useRef, useState } from 'react';
import { useElementSize, cx } from '@atom-screen/core';
import type { MarqueeProps } from './Marquee.types';
import styles from './Marquee.module.css';

/**
 * 公告跑马灯：内容无缝横向循环滚动。
 * 速度按内容宽度自适应（speed px/s），悬停可暂停，两侧淡出遮罩。
 */
export function Marquee({
  items,
  speed = 40,
  hoverPause = true,
  fade = true,
  className,
  style,
  children,
}: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  const copyRef = useRef<HTMLDivElement>(null);
  const copySize = useElementSize(copyRef);

  // 时长 = 单份内容宽度 / 速度；宽度未测得前不启用动画，避免首帧跳动
  const duration = copySize.width > 0 && speed > 0 ? copySize.width / speed : 0;

  const copy = (
    <div ref={copyRef} className={styles.copy}>
      {items.map((item, index) => (
        <span key={index} className={styles.item}>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cx(styles.marquee, fade && styles.fade, className)}
      style={style}
      onMouseEnter={hoverPause ? () => setPaused(true) : undefined}
      onMouseLeave={hoverPause ? () => setPaused(false) : undefined}
    >
      <div
        className={cx(styles.track, paused && styles.paused)}
        style={duration > 0 ? { animationDuration: `${duration}s` } : { animation: 'none' }}
      >
        {copy}
        <div className={styles.copy} aria-hidden="true">
          {items.map((item, index) => (
            <span key={index} className={styles.item}>
              {item}
            </span>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
