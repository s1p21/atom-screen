/** 将数字按千分位分组并保留指定小数位。 */
export function formatNumber(value: number, precision = 0, separator = ','): string {
  const fixed = Number.isFinite(value) ? value.toFixed(precision) : String(0);
  if (!separator) return fixed;
  const [intPart, decimalPart] = fixed.split('.');
  const sign = intPart.startsWith('-') ? '-' : '';
  const digits = sign ? intPart.slice(1) : intPart;
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return decimalPart !== undefined ? `${sign}${grouped}.${decimalPart}` : `${sign}${grouped}`;
}

/** 按格式化模板输出时间文本，支持 YYYY / MM / DD / HH / mm / ss 令牌。 */
export function formatTime(date: Date, template = 'HH:mm:ss'): string {
  const pad = (n: number, len = 2) => String(n).padStart(len, '0');
  return template
    .replace(/YYYY/g, String(date.getFullYear()))
    .replace(/MM/g, pad(date.getMonth() + 1))
    .replace(/DD/g, pad(date.getDate()))
    .replace(/HH/g, pad(date.getHours()))
    .replace(/mm/g, pad(date.getMinutes()))
    .replace(/ss/g, pad(date.getSeconds()));
}
