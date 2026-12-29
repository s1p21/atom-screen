import { useState } from 'react';
import { cx } from '@atom-screen/core';
import { useCarousel } from '../../hooks/useCarousel';
import type { ScrollBoardProps } from './ScrollBoard.types';
import styles from './ScrollBoard.module.css';

const SCROLL_DURATION = 500;

/**
 * 滚动数据表格：表头固定，数据行超出可视行数时无缝轮播。
 * 行高与可视行数按设计稿像素指定，颜色跟随主题变量，悬停可暂停。
 */
export function ScrollBoard({
  header,
  rows,
  widths,
  rowHeight = 40,
  visibleRows = 5,
  interval = 3000,
  hoverPause = true,
  className,
  style,
  children,
}: ScrollBoardProps) {
  const [paused, setPaused] = useState(false);
  const rowCount = rows.length;
  const enabled = rowCount > visibleRows && interval > 0;

  const { startIndex, offset, animating } = useCarousel({
    count: rowCount,
    enabled,
    rowHeight,
    interval,
    paused,
    duration: SCROLL_DURATION,
  });

  const columnWidth = (index: number): React.CSSProperties | undefined => {
    const weight = widths?.[index];
    if (!weight) return undefined;
    return { flexGrow: weight, flexBasis: 0 };
  };

  return (
    <div className={cx(styles.board, className)} style={style}>
      {header.length > 0 && (
        <div className={styles.header} style={{ height: rowHeight }}>
          {header.map((title, index) => (
            <span key={index} className={styles.headerCell} style={columnWidth(index)}>
              {title}
            </span>
          ))}
        </div>
      )}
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
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={cx(styles.row, rowIndex % 2 === 1 && styles.rowOdd)}
              style={{ height: rowHeight }}
            >
              {row.map((cell, cellIndex) => (
                <span key={cellIndex} className={styles.cell} style={columnWidth(cellIndex)}>
                  {cell}
                </span>
              ))}
            </div>
          ))}
          {rowCount === 0 && <div className={styles.empty}>暂无数据</div>}
        </div>
      </div>
      {children}
    </div>
  );
}
