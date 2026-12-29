import { useMemo, useState } from 'react';
import { cx } from '@atom-screen/core';
import { useCarousel } from '../../hooks/useCarousel';
import type { ScrollRankingProps, ScrollRankingSkin } from './ScrollRanking.types';
import styles from './ScrollRanking.module.css';

const SCROLL_DURATION = 500;

/** 这些皮肤使用两位补零序号（如 01 / 07）。 */
const PADDED_SKINS = new Set<ScrollRankingSkin>(['neon', 'mecha', 'orbit', 'holo', 'ice']);

/**
 * 滚动排名列表：序号徽标（前三名高亮）+ 数值进度条，
 * 数据超过可视行数时无缝轮播，悬停暂停。
 * 通过 skin 切换视觉皮肤（data-skin 属性驱动 CSS 变体，可自定义扩展）。
 */
export function ScrollRanking({
  items,
  skin = 'classic',
  sort = false,
  rowHeight = 48,
  visibleRows = 5,
  interval = 3000,
  bar = true,
  hoverPause = true,
  className,
  style,
  children,
}: ScrollRankingProps) {
  const [paused, setPaused] = useState(false);

  const rankedItems = useMemo(() => {
    if (!sort) return items.map((item, index) => ({ ...item, rank: index + 1 }));
    return [...items]
      .sort((a, b) => Number(b.value) - Number(a.value))
      .map((item, index) => ({ ...item, rank: index + 1 }));
  }, [items, sort]);

  const maxNumeric = useMemo(() => {
    const values = items.map((item) => Number(item.value)).filter((v) => Number.isFinite(v));
    return values.length > 0 ? Math.max(...values) : 0;
  }, [items]);

  const itemCount = rankedItems.length;
  const enabled = itemCount > visibleRows && interval > 0;
  const { startIndex, offset, animating } = useCarousel({
    count: itemCount,
    enabled,
    rowHeight,
    interval,
    paused,
    duration: SCROLL_DURATION,
  });

  const formatRank = (rank: number): string =>
    PADDED_SKINS.has(skin) ? String(rank).padStart(2, '0') : String(rank);

  return (
    <div
      className={cx(styles.ranking, className)}
      data-skin={skin}
      style={style}
    >
      <div
        className={styles.viewport}
        style={{ height: visibleRows * rowHeight }}
        onMouseEnter={hoverPause && enabled ? () => setPaused(true) : undefined}
        onMouseLeave={hoverPause && enabled ? () => setPaused(false) : undefined}
      >
        <div
          className={styles.rows}
          style={{
            transform: `translateY(${-(startIndex * rowHeight) + offset}px)`,
            transition: animating ? `transform ${SCROLL_DURATION}ms linear` : 'none',
          }}
        >
          {rankedItems.map((item) => (
            <div key={item.name} className={styles.row} style={{ height: rowHeight }}>
              <span className={cx(styles.rankNo, item.rank <= 3 && styles.rankTop)}>
                {formatRank(item.rank)}
              </span>
              <div className={styles.body}>
                <div className={styles.rowHead}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.value}>{item.value}</span>
                </div>
                {bar && Number.isFinite(Number(item.value)) && maxNumeric > 0 && (
                  <div className={styles.track}>
                    <div
                      className={styles.bar}
                      style={{ width: `${(Number(item.value) / maxNumeric) * 100}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
          {itemCount === 0 && <div className={styles.empty}>暂无数据</div>}
        </div>
      </div>
      {children}
    </div>
  );
}
