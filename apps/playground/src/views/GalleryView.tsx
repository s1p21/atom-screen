import type { ReactNode } from 'react';
import { LineChart, PieChart, RadarChart } from '@atom-screen/charts';
import {
  BorderBox,
  Marquee,
  MessageCarousel,
  PanelTitle,
  ScreenHeader,
  ScrollRanking,
} from '@atom-screen/decorations';
import {
  announcements,
  galleryMessages,
  galleryRanking,
  radarIndicators,
  radarSeries,
  rankingSkins,
  trafficData,
  trafficSources,
} from '../data';

/** 组件画廊视图：参考 Leaf Screen 组织方式，展示组件基座的多皮肤/多形态变体。 */
export function GalleryView({ clock }: { clock: ReactNode }) {
  return (
    <div className="gallery">
      <ScreenHeader title="组件画廊" height={80} right={clock} />

      <div className="gallery-strip">
        <span className="gallery-strip-label">公告</span>
        <Marquee items={announcements} speed={36} />
      </div>

      <section className="gallery-grid">
        {rankingSkins.map(({ skin, label }) => (
          <BorderBox key={skin} className="skin-card">
            <PanelTitle title={`滚动排行 · ${label}`} live="LIVE" />
            <ScrollRanking
              items={[...galleryRanking]}
              skin={skin}
              sort
              rowHeight={44}
              visibleRows={4}
              interval={3200}
            />
          </BorderBox>
        ))}
      </section>

      <section className="gallery-charts">
        <BorderBox className="chart-card">
          <PanelTitle title="折线图 · 阶梯跃迁" live="实时数据" />
          <LineChart
            data={trafficData}
            xField="time"
            yField="inbound"
            seriesName="入站"
            step
            smooth={false}
          />
        </BorderBox>
        <BorderBox className="chart-card">
          <PanelTitle title="折线图 · 极值警戒" live="实时数据" />
          <LineChart
            data={trafficData}
            xField="time"
            yField="inbound"
            seriesName="入站"
            area
            showExtremes
          />
        </BorderBox>
        <BorderBox className="chart-card">
          <PanelTitle title="饼图 · 南丁格尔玫瑰" live="实时数据" />
          <PieChart data={trafficSources} nameField="name" valueField="value" rose />
        </BorderBox>
        <BorderBox className="chart-card">
          <PanelTitle title="雷达图 · 多维评估" live="实时数据" />
          <RadarChart indicators={radarIndicators} series={radarSeries} />
        </BorderBox>
      </section>

      <div className="gallery-strip">
        <span className="gallery-strip-label">播报</span>
        <MessageCarousel items={galleryMessages} height={40} interval={3200} />
      </div>
    </div>
  );
}
