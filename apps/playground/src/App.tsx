import { useEffect, useMemo, useState } from 'react';
import { Screen, registerThemes } from '@atom-screen/core';
import { DigitalClock, ScreenTabs } from '@atom-screen/decorations';
import { builtinThemes, toThemeDefinition } from '@atom-screen/themes';
import { ChartsView } from './views/ChartsView';
import { CockpitView } from './views/CockpitView';
import { GalleryView } from './views/GalleryView';
import { TableView } from './views/TableView';

registerThemes(Object.values(builtinThemes).map(toThemeDefinition));

const THEME_NAMES = ['dark', 'cyber', 'blue'] as const;
type ThemeName = (typeof THEME_NAMES)[number];

const VIEW_TABS = [
  { key: 'cockpit', label: '驾驶舱' },
  { key: 'gallery', label: '组件画廊' },
  { key: 'tables', label: '滚动表格' },
  { key: 'charts', label: '数据图表' },
];
type ViewKey = (typeof VIEW_TABS)[number]['key'];

export default function App() {
  const [themeName, setThemeName] = useState<ThemeName>('dark');
  const [view, setView] = useState<ViewKey>('cockpit');

  const theme = useMemo(() => toThemeDefinition(builtinThemes[themeName]), [themeName]);

  // 全局统一时间源：两个视图的时钟共用
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const clock = <DigitalClock value={now} className="header-clock" />;

  return (
    <div className="app">
      <div className="theme-switcher">
        {THEME_NAMES.map((name) => (
          <button
            key={name}
            type="button"
            className={name === themeName ? 'active' : undefined}
            onClick={() => setThemeName(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <Screen width={1920} height={1080} fit="contain" theme={theme}>
        <ScreenTabs
          items={VIEW_TABS}
          activeKey={view}
          onChange={(key) => setView(key as ViewKey)}
          className="view-tabs"
        />
        {view === 'cockpit' && <CockpitView clock={clock} />}
        {view === 'gallery' && <GalleryView clock={clock} />}
        {view === 'tables' && <TableView />}
        {view === 'charts' && <ChartsView />}
      </Screen>
    </div>
  );
}
