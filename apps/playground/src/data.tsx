export const gaugeValue = 87;

export const rankingItems = [
  { name: '华东节点', value: 98.2 },
  { name: '华北节点', value: 96.7 },
  { name: '华南节点', value: 95.4 },
  { name: '西南节点', value: 93.8 },
  { name: '东北节点', value: 92.1 },
  { name: '西北节点', value: 90.6 },
  { name: '海外节点', value: 88.9 },
];

export const kpiList = [
  { label: '接入设备', value: 12846, precision: 0, unit: '台' },
  { label: '今日数据处理', value: 3.2, precision: 1, unit: '亿条' },
  { label: '系统可用率', value: 99.99, precision: 2, unit: '%' },
];

export const trafficData = [
  { time: '08:00', inbound: 320, outbound: 240 },
  { time: '10:00', inbound: 452, outbound: 380 },
  { time: '12:00', inbound: 601, outbound: 420 },
  { time: '14:00', inbound: 548, outbound: 466 },
  { time: '16:00', inbound: 702, outbound: 510 },
  { time: '18:00', inbound: 866, outbound: 640 },
  { time: '20:00', inbound: 634, outbound: 520 },
];

export const trafficSources = [
  { name: '直连', value: 420 },
  { name: '代理', value: 310 },
  { name: 'CDN', value: 260 },
  { name: '专线', value: 180 },
];

export const alarmHeader = ['时间', '级别', '告警内容', '节点'];

type AlarmLevel = '严重' | '警告' | '提示';

const alarmSeed: Array<[string, AlarmLevel, string, string]> = [
  ['12:01', '警告', 'CPU 使用率超过 80%', '华东-03'],
  ['11:47', '提示', '例行巡检完成', '华北-01'],
  ['11:32', '严重', '数据库主从延迟 15s', '华南-02'],
  ['11:15', '警告', '消息队列堆积 2 万条', '西南-01'],
  ['10:58', '提示', '灰度发布完成', '东北-02'],
  ['10:40', '警告', '磁盘使用率 85%', '西北-04'],
  ['10:22', '提示', '备份任务成功', '华东-01'],
  ['10:05', '严重', '接口错误率突增', '华北-05'],
];

const levelColor: Record<AlarmLevel, string> = {
  严重: 'var(--as-color-danger, #FF4D4F)',
  警告: 'var(--as-color-warning, #F5A623)',
  提示: 'var(--as-color-success, #52C41A)',
};

export const alarmRows = alarmSeed.map(([time, level, message, node]) => [
  time,
  <span key={level} style={{ color: levelColor[level], fontWeight: 600 }}>
    {level}
  </span>,
  message,
  node,
]);

export const feedList = ['华东节点完成灰度升级', '数据管道扩容至 40 节点', '数字孪生模块联调中'];

/* ---------- 组件画廊 ---------- */

export const announcements = [
  '华东节点完成灰度升级，服务可用率 99.99%',
  '数据管道扩容至 40 节点，吞吐提升 35%',
  '数字孪生模块进入联调阶段',
  '新一代 GPU 集群完成部署',
];

export const galleryMessages = [
  <span key="1">
    <b style={{ color: 'var(--as-color-primary)' }}>[调度]</b> 星河园区算力配额已扩容至 120 PFLOPS
  </span>,
  <span key="2">
    <b style={{ color: 'var(--as-color-success)' }}>[运维]</b> 全链路巡检完成，未发现异常项
  </span>,
  <span key="3">
    <b style={{ color: 'var(--as-color-warning)' }}>[容量]</b> 华南对象存储使用率达到 82%，请关注
  </span>,
];

export const radarIndicators = [
  { name: '算力', max: 100 },
  { name: '存储', max: 100 },
  { name: '网络', max: 100 },
  { name: '安全', max: 100 },
  { name: '调度', max: 100 },
];

export const radarSeries = [
  { name: '华东', values: [86, 78, 92, 74, 88] },
  { name: '华北', values: [72, 88, 64, 90, 70] },
];

export const galleryRanking = [
  { name: '星河园区', value: 96.8 },
  { name: '云海中心', value: 88.5 },
  { name: '光谷基地', value: 81.2 },
  { name: '智慧港湾', value: 75.6 },
  { name: '科创走廊', value: 69.3 },
  { name: '数字枢纽', value: 62.4 },
];

export const rankingSkins = [
  { skin: 'classic', label: '经典款' },
  { skin: 'neon', label: '霓虹竞速' },
  { skin: 'mecha', label: '机甲战术' },
  { skin: 'orbit', label: '星轨流光' },
  { skin: 'gold', label: '荣耀金榜' },
  { skin: 'energy', label: '分格能量' },
  { skin: 'holo', label: '全息扫描' },
  { skin: 'aurora', label: '极光幻彩' },
] as const;

/* ---------- 滚动表格 · 内容形态 ---------- */

export const funnelData = [
  { name: '访问', value: 8600 },
  { name: '注册', value: 5400 },
  { name: '试用', value: 3200 },
  { name: '付费', value: 1800 },
  { name: '续费', value: 1240 },
];

export const regionRanking = [
  { name: '华东', value: 96.8 },
  { name: '华北', value: 88.5 },
  { name: '华南', value: 81.2 },
  { name: '西南', value: 75.6 },
  { name: '东北', value: 69.3 },
  { name: '西北', value: 62.4 },
];

export const capacityData = [
  { name: '算力集群', load: 74, peak: 88 },
  { name: '存储集群', load: 62, peak: 95 },
  { name: '网络交换', load: 83, peak: 91 },
];
