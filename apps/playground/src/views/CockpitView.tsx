import type { ReactNode } from 'react';
import { GaugeChart, LineChart, PieChart } from '@atom-screen/charts';
import {
  BorderBox,
  Decoration,
  DigitalFlop,
  Loading,
  ScrollBoard,
  ScrollRanking,
} from '@atom-screen/decorations';
import {
  alarmHeader,
  alarmRows,
  feedList,
  gaugeValue,
  kpiList,
  rankingItems,
  trafficData,
  trafficSources,
} from '../data';

/** 驾驶舱视图：真实业务大屏布局示例。 */
export function CockpitView({ clock }: { clock: ReactNode }) {
  return (
    <div className="dashboard">
      <header className="header">
        <Decoration type="line" className="header-line" />
        <h1>原子站 · 数据驾驶舱</h1>
        <span className="header-side right header-clock">{clock}</span>
      </header>

      <main className="grid">
        <section className="column">
          <BorderBox className="panel">
            <h2 className="panel-title">系统健康度</h2>
            <GaugeChart value={gaugeValue} max={100} name="健康度" unit="%" precision={1} />
          </BorderBox>
          <BorderBox className="panel">
            <h2 className="panel-title">节点可用率排名</h2>
            <ScrollRanking items={rankingItems} sort visibleRows={4} interval={2500} />
          </BorderBox>
          <BorderBox className="panel">
            <h2 className="panel-title">运维动态</h2>
            <ul className="feed">
              {feedList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </BorderBox>
        </section>

        <section className="column">
          <div className="kpis">
            {kpiList.map((kpi) => (
              <div key={kpi.label} className="kpi">
                <DigitalFlop
                  className="kpi-flop"
                  value={kpi.value}
                  precision={kpi.precision}
                  suffix={kpi.unit}
                  duration={1200}
                />
                <div className="kpi-label">{kpi.label}</div>
              </div>
            ))}
          </div>
          <BorderBox className="panel">
            <h2 className="panel-title">实时流量监控（MB/s）</h2>
            <LineChart data={trafficData} xField="time" yField={['inbound', 'outbound']} area />
          </BorderBox>
        </section>

        <section className="column">
          <BorderBox className="panel" type="frame">
            <h2 className="panel-title">流量来源分布（MB）</h2>
            <PieChart data={trafficSources} nameField="name" valueField="value" />
          </BorderBox>
          <BorderBox className="panel" type="corner">
            <h2 className="panel-title">实时告警</h2>
            <ScrollBoard
              header={alarmHeader}
              rows={alarmRows}
              widths={[1, 1, 3, 1.2]}
              rowHeight={42}
              visibleRows={5}
              interval={2800}
            />
          </BorderBox>
        </section>
      </main>

      <footer className="footer">
        <span className="footer-status">
          <Decoration type="capsule" className="footer-capsule" animated={false} />
          数据链路正常 · 每 5s 刷新
        </span>
        <span className="footer-sync">
          <Loading variant="dots" size={16} text="SYNC" />
        </span>
      </footer>
    </div>
  );
}
