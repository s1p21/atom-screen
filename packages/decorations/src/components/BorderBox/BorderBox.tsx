import { type CSSProperties } from 'react';
import { cx } from '@atom-screen/core';
import type { BorderBoxProps } from './BorderBox.types';
import styles from './BorderBox.module.css';

/**
 * 大屏边框容器：为大屏面板提供统一视觉框体与装饰。
 * 静态部分用 SVG/CSS 描绘，动效使用 CSS Animation；
 * 颜色缺省跟随主题变量，也可通过 color / background 属性覆盖。
 */
export function BorderBox({
  type = 'corner',
  color,
  background,
  animated = true,
  duration = 3,
  className,
  style,
  children,
}: BorderBoxProps) {
  const cssVars = {
    '--as-borderbox-color': color,
    '--as-borderbox-background': background,
    '--as-borderbox-duration': `${duration}s`,
  } as CSSProperties;

  return (
    <div
      className={cx(styles.borderBox, styles[type], animated && styles.animated, className)}
      style={{ ...cssVars, ...style }}
    >
      {type === 'corner' && (
        <>
          <svg
            className={styles.corners}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline points="0,18 0,0 18,0" vectorEffect="non-scaling-stroke" />
            <polyline points="82,0 100,0 100,18" vectorEffect="non-scaling-stroke" />
            <polyline points="100,82 100,100 82,100" vectorEffect="non-scaling-stroke" />
            <polyline points="18,100 0,100 0,82" vectorEffect="non-scaling-stroke" />
          </svg>
          {animated && <span className={styles.scanLine} aria-hidden="true" />}
        </>
      )}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
