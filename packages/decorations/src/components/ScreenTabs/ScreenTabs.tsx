import { useState } from 'react';
import { cx } from '@atom-screen/core';
import type { ScreenTabsProps } from './ScreenTabs.types';
import styles from './ScreenTabs.module.css';

/**
 * 业务切换标签：大屏内多视图/多业务切换。
 * 支持受控与非受控两种模式，激活态使用主题主色下划线 + 辉光。
 */
export function ScreenTabs({
  items,
  activeKey,
  defaultActiveKey,
  onChange,
  className,
  style,
  children,
}: ScreenTabsProps) {
  const [innerKey, setInnerKey] = useState(() => defaultActiveKey ?? items[0]?.key);
  const currentKey = activeKey ?? innerKey;

  const select = (key: string) => {
    if (activeKey == null) setInnerKey(key);
    onChange?.(key);
  };

  return (
    <div className={cx(styles.tabs, className)} role="tablist" style={style}>
      {items.map((item) => {
        const active = item.key === currentKey;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            className={cx(styles.tab, active && styles.active)}
            onClick={() => select(item.key)}
          >
            <span className={styles.label}>{item.label}</span>
            {active && <span className={styles.indicator} aria-hidden="true" />}
          </button>
        );
      })}
      {children}
    </div>
  );
}
