import { type CSSProperties } from 'react';
import { cx } from '@atom-screen/core';
import type { DecorationProps } from './Decoration.types';
import styles from './Decoration.module.css';

/**
 * 装饰线条元素：标题两侧、面板角落的视觉点缀。
 * 纯 CSS/SVG 实现，颜色缺省跟随主题，可按属性覆盖。
 */
export function Decoration({
  type = 'line',
  color,
  animated = true,
  duration = 3,
  className,
  style,
  children,
}: DecorationProps) {
  const cssVars = {
    '--as-decoration-color': color,
    '--as-decoration-duration': `${duration}s`,
  } as CSSProperties;

  return (
    <span
      className={cx(styles.decoration, styles[type], animated && styles.animated, className)}
      style={{ ...cssVars, ...style }}
      aria-hidden="true"
    >
      {type === 'line' && <span className={styles.lineDot} />}
      {type === 'plus' && (
        <>
          <span className={cx(styles.plusArm, styles.plusArmH)} />
          <span className={cx(styles.plusArm, styles.plusArmV)} />
        </>
      )}
      {children}
    </span>
  );
}
