import { BarChart, FunnelChart, GaugeChart } from '@atom-screen/charts';
import { BorderBox, PanelTitle } from '@atom-screen/decorations';
import { capacityData, funnelData, regionRanking } from '../data';

/** 数据图表视图：漏斗 / 横向排名条形 / 多系列柱状 / 仪表盘。 */
export function ChartsView() {
  return (
    <div className="gallery">
      <div className="view-head">
        <h2 className="view-title">数据图表</h2>
        <span className="view-subtitle">FunnelChart 漏斗 · BarChart horizontal 排名 · 多系列柱状 · GaugeChart</span>
      </div>

      <section className="charts-view-grid">
        <BorderBox className="chart-card">
          <PanelTitle title="漏斗图 · 转化分析" live="实时数据" />
          <FunnelChart data={funnelData} nameField="name" valueField="value" />
        </BorderBox>
        <BorderBox className="chart-card">
          <PanelTitle title="横向条形 · 区域排名" live="实时数据" />
          <BarChart
            data={regionRanking}
            xField="name"
            yField="value"
            seriesName="达成率"
            horizontal
            barMaxWidth={18}
            radius={3}
          />
        </BorderBox>
        <BorderBox className="chart-card">
          <PanelTitle title="柱状图 · 集群负载对比" live="实时数据" />
          <BarChart
            data={capacityData}
            xField="name"
            yField={['load', 'peak']}
            barMaxWidth={28}
            radius={4}
          />
        </BorderBox>
        <BorderBox className="chart-card">
          <PanelTitle title="仪表盘 · 综合负载" live="实时数据" />
          <GaugeChart value={78.4} max={100} name="负载" unit="%" precision={1} />
        </BorderBox>
      </section>
    </div>
  );
}
