import { BorderBox, PanelTitle, ScrollBoard } from '@atom-screen/decorations';

/* ---------- 演示单元格（Slot 模式：ScrollBoard 单元格可渲染任意节点） ---------- */

function ProgressCell({ value }: { value: number }) {
  const level = value >= 80 ? 'var(--as-color-success)' : value >= 60 ? 'var(--as-color-warning)' : 'var(--as-color-danger)';
  return (
    <span className="cell-progress">
      <span className="cell-progress-track">
        <span className="cell-progress-bar" style={{ width: `${value}%`, background: level }} />
      </span>
      <span className="cell-progress-num">{value}%</span>
    </span>
  );
}

function SparklineCell({ data, up }: { data: number[]; up: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => `${2 + (i / (data.length - 1)) * 60},${18 - ((v - min) / range) * 14}`)
    .join(' ');
  const color = up ? 'var(--as-color-success, #52C41A)' : 'var(--as-color-danger, #FF4D4F)';
  return (
    <span className="cell-trend">
      <svg width="64" height="20" aria-hidden="true">
        <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" />
      </svg>
      <span style={{ color, fontWeight: 600 }}>{up ? '↑' : '↓'}</span>
    </span>
  );
}

function AmountCell({ value }: { value: number }) {
  const positive = value >= 0;
  const text = `${positive ? '+' : '−'}¥${Math.abs(value).toLocaleString('zh-CN')}`;
  return (
    <span style={{ color: positive ? 'var(--as-color-success, #52C41A)' : 'var(--as-color-danger, #FF4D4F)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
      {text}
    </span>
  );
}

function StatusCell({ text, tone }: { text: string; tone: 'ok' | 'run' | 'wait' }) {
  const color = tone === 'ok' ? 'var(--as-color-success, #52C41A)' : tone === 'run' ? 'var(--as-color-primary, #00E5FF)' : 'var(--as-color-warning, #F5A623)';
  return (
    <span className="cell-status" style={{ color, borderColor: color }}>
      {text}
    </span>
  );
}

function EtaCell({ minutes }: { minutes: number }) {
  return (
    <span style={{ color: minutes <= 4 ? 'var(--as-color-primary, #00E5FF)' : 'var(--as-color-text-secondary)', fontWeight: minutes <= 4 ? 600 : 400 }}>
      {minutes} min
    </span>
  );
}

/* ---------- 六种内容形态（对齐 Leaf Screen 滚动表格变体） ---------- */

const names = ['星河园区', '云海中心', '光谷基地', '智慧港湾', '科创走廊', '数字枢纽'];

const capacityRows = names.map((name, i) => [
  name,
  <ProgressCell key="p" value={[96, 88, 81, 75, 69, 62][i]} />,
]);

const trendSeed = [
  { up: true, values: [3, 5, 4, 7, 6, 9] },
  { up: false, values: [8, 7, 8, 6, 5, 4] },
  { up: true, values: [2, 3, 5, 4, 6, 8] },
  { up: false, values: [9, 8, 6, 7, 5, 4] },
  { up: true, values: [4, 4, 6, 5, 8, 9] },
  { up: false, values: [6, 5, 7, 4, 3, 2] },
];
const trendRows = names.map((name, i) => [
  name,
  <SparklineCell key="s" data={trendSeed[i].values} up={trendSeed[i].up} />,
  <span key="v" style={{ color: trendSeed[i].up ? 'var(--as-color-success)' : 'var(--as-color-danger)', fontWeight: 600 }}>
    {[96, 88, 81, 75, 69, 62][i]}
  </span>,
]);

const flowSeed = [9600, -8800, 8100, -7500, 6900, -6200];
const flowRows = names.map((name, i) => [
  `09:${12 + i * 3}`,
  name,
  <AmountCell key="a" value={flowSeed[i]} />,
]);

const logisticsRows = names.map((name, i) => [
  `${name.slice(0, 2)}-0${i + 1}`,
  `${name.slice(0, 2)} → 中心仓`,
  <EtaCell key="e" minutes={3 + i} />,
]);

const timelineStatus: Array<[string, 'ok' | 'run' | 'wait']> = [
  ['已完成', 'ok'],
  ['处理中', 'run'],
  ['待复核', 'wait'],
  ['已完成', 'ok'],
  ['处理中', 'run'],
  ['待复核', 'wait'],
];
const timelineRows = names.map((name, i) => [
  `09:${12 + i * 3}`,
  name,
  <StatusCell key="s" text={timelineStatus[i][0]} tone={timelineStatus[i][1]} />,
]);

const energyRows = names.map((name, i) => [
  name,
  <span key="v" style={{ color: 'var(--as-color-primary, #00E5FF)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
    {[96, 88, 81, 75, 69, 62][i]} kWh
  </span>,
]);

const CARD_ROW_HEIGHT = 42;
const CARD_INTERVAL = 2600;

/** 滚动表格视图：同一 ScrollBoard 基座 + 单元格插槽的六种内容形态。 */
export function TableView() {
  return (
    <div className="gallery">
      <div className="view-head">
        <h2 className="view-title">滚动表格 · 内容形态</h2>
        <span className="view-subtitle">ScrollBoard 基座 + 单元格插槽（ReactNode），业务形态自由组合</span>
      </div>

      <section className="tables-grid">
        <BorderBox className="table-card">
          <PanelTitle title="产能进度" live="实时数据" />
          <ScrollBoard header={['产线', '产能达成']} rows={capacityRows} rowHeight={CARD_ROW_HEIGHT} visibleRows={4} interval={CARD_INTERVAL} />
        </BorderBox>
        <BorderBox className="table-card">
          <PanelTitle title="指标趋势" live="实时数据" />
          <ScrollBoard header={['指标', '近时趋势', '当前值']} widths={[1, 2, 1]} rows={trendRows} rowHeight={CARD_ROW_HEIGHT} visibleRows={4} interval={CARD_INTERVAL} />
        </BorderBox>
        <BorderBox className="table-card">
          <PanelTitle title="资金交易流水" live="实时数据" />
          <ScrollBoard header={['时间', '账户', '变动金额']} widths={[1, 1.4, 1.4]} rows={flowRows} rowHeight={CARD_ROW_HEIGHT} visibleRows={4} interval={CARD_INTERVAL} />
        </BorderBox>
        <BorderBox className="table-card">
          <PanelTitle title="物流到站看板" live="实时数据" />
          <ScrollBoard header={['车次', '路线', '到站']} widths={[1, 2, 1]} rows={logisticsRows} rowHeight={CARD_ROW_HEIGHT} visibleRows={4} interval={CARD_INTERVAL} />
        </BorderBox>
        <BorderBox className="table-card">
          <PanelTitle title="任务流转时间轴" live="实时数据" />
          <ScrollBoard header={['节点时间', '任务', '阶段']} widths={[1, 1.4, 1.2]} rows={timelineRows} rowHeight={CARD_ROW_HEIGHT} visibleRows={4} interval={CARD_INTERVAL} />
        </BorderBox>
        <BorderBox className="table-card">
          <PanelTitle title="能源消耗分析" live="实时数据" />
          <ScrollBoard header={['区域', '用能量']} rows={energyRows} rowHeight={CARD_ROW_HEIGHT} visibleRows={4} interval={CARD_INTERVAL} />
        </BorderBox>
      </section>
    </div>
  );
}
