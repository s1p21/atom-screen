/** 将 #RRGGBB 转为 rgba；不支持的格式原样返回。 */
export function withAlpha(color: string, alpha: number): string {
  if (/^#[0-9a-f]{6}$/i.test(color)) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return color;
}

/** 强调元素发光 */
export const glow = (color: string, blur = 12, alpha = 0.5): string =>
  `0 0 ${blur}px ${withAlpha(color, alpha)}`;
