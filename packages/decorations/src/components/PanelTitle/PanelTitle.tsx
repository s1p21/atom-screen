import { cx } from '@atom-screen/core';
import type { PanelTitleProps } from './PanelTitle.types';
import styles from './PanelTitle.module.css';

/**
 * 区块标题：面板卡片的标准标题条。
 * 左侧强调条 + 标题 + 右侧徽标（支持 LIVE 脉冲点样式）。
 */
export function PanelTitle({
  title,
  badge,
  live,
  accent = true,
  className,
  style,
  children,
}: PanelTitleProps) {
  return (
    <div className={cx(styles.panelTitle, className)} style={style}>
      {accent && <span className={styles.accent} aria-hidden="true" />}
      <span className={styles.text}>{title}</span>
      <span className={styles.spacer} />
      {live != null && (
        <span className={styles.live}>
          <i className={styles.liveDot} aria-hidden="true" />
          {live}
        </span>
      )}
      {badge != null && <span className={styles.badge}>{badge}</span>}
      {children}
    </div>
  );
}
