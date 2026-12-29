import { useMemo, type CSSProperties } from 'react';
import { cx } from '@atom-screen/core';
import { formatNumber } from '../../utils/format';
import { useCountUp } from './useCountUp';
import type { DigitalFlopProps } from './DigitalFlop.types';
import styles from './DigitalFlop.module.css';

/**
 * 数字翻牌器：大屏核心指标展示。
 * 数值变化时以 easeOutCubic 缓动滚动，千分位分组与前后缀可配置，
 * 字体/颜色默认跟随主题变量。
 */
export function DigitalFlop({
  value,
  prefix,
  suffix,
  precision = 0,
  separator = ',',
  duration = 1000,
  className,
  style,
  children,
}: DigitalFlopProps) {
  const display = useCountUp(value, duration);
  const text = useMemo(
    () => formatNumber(display, precision, separator),
    [display, precision, separator],
  );

  const cssVars = {} as CSSProperties;

  return (
    <span className={cx(styles.flop, className)} style={{ ...cssVars, ...style }}>
      {prefix != null && <span className={styles.prefix}>{prefix}</span>}
      <span className={styles.value}>{text}</span>
      {suffix != null && <span className={styles.suffix}>{suffix}</span>}
      {children}
    </span>
  );
}
