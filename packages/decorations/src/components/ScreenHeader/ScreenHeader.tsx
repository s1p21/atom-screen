import { cx } from '@atom-screen/core';
import { Decoration } from '../Decoration';
import type { ScreenHeaderProps } from './ScreenHeader.types';
import styles from './ScreenHeader.module.css';

/**
 * 大屏顶部标题头：中央标题 + 背后贯穿装饰线 + 左右插槽。
 * 组合 Decoration 构成，是大屏布局的顶栏标准件。
 */
export function ScreenHeader({
  title,
  height = 84,
  left,
  right,
  showLine = true,
  className,
  style,
  children,
}: ScreenHeaderProps) {
  return (
    <header className={cx(styles.header, className)} style={{ height, ...style }}>
      {left != null && <div className={cx(styles.side, styles.left)}>{left}</div>}
      {showLine && <Decoration type="line" className={styles.line} />}
      <h1 className={styles.title}>{title}</h1>
      {right != null && <div className={cx(styles.side, styles.right)}>{right}</div>}
      {children}
    </header>
  );
}
