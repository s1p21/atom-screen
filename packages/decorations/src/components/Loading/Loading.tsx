import { cx } from '@atom-screen/core';
import type { LoadingProps } from './Loading.types';
import styles from './Loading.module.css';

/** 大屏加载动画：纯 CSS 动效，颜色跟随主题主色。 */
export function Loading({
  text,
  variant = 'ring',
  size = 48,
  className,
  style,
  children,
}: LoadingProps) {
  return (
    <div className={cx(styles.loading, className)} style={style}>
      {variant === 'ring' ? (
        <span
          className={styles.ring}
          style={{ width: size, height: size, borderWidth: Math.max(2, size / 12) }}
          aria-hidden="true"
        />
      ) : (
        <span className={styles.dots} aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <i key={index} className={styles.dot} style={{ width: size / 6, height: size / 6 }} />
          ))}
        </span>
      )}
      {text != null && <span className={styles.text}>{text}</span>}
      {children}
    </div>
  );
}
