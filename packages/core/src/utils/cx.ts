/** 轻量 className 组合器：过滤空值后以空格连接。 */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
