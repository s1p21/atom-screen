import { useEffect, useState } from 'react';
import { cx } from '@atom-screen/core';
import { formatTime } from '../../utils/format';
import type { DigitalClockProps } from './DigitalClock.types';
import styles from './DigitalClock.module.css';

/**
 * 数字时钟：大屏头部时间展示。
 * 默认每秒自更新，也可传入受控时间源（统一由业务层供时，便于测试与回放场景）。
 */
export function DigitalClock({
  value,
  format = 'HH:mm:ss',
  className,
  style,
  children,
}: DigitalClockProps) {
  const [now, setNow] = useState(() => value ?? new Date());

  useEffect(() => {
    if (value) {
      setNow(value);
      return;
    }
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <time className={cx(styles.clock, className)} style={style} dateTime={now.toISOString()}>
      {formatTime(now, format)}
      {children}
    </time>
  );
}
