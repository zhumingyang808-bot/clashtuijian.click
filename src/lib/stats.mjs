/**
 * 统一统计函数模块（文章、品牌档案、Lighthouse 性能与审计脚本共用）
 * 严格遵循：奇数长度取中间值，偶数长度取中间两个数值平均值
 */

export function median(values) {
  if (!Array.isArray(values) || values.length === 0) return null;
  const nums = values.filter((v) => typeof v === 'number' && Number.isFinite(v));
  if (nums.length === 0) return null;
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) {
    return sorted[mid];
  }
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

export function mean(values, decimals = 3) {
  if (!Array.isArray(values) || values.length === 0) return null;
  const nums = values.filter((v) => typeof v === 'number' && Number.isFinite(v));
  if (nums.length === 0) return null;
  const sum = nums.reduce((acc, n) => acc + n, 0);
  const factor = 10 ** decimals;
  return Math.round((sum / nums.length) * factor) / factor;
}

export function summarizeNumbers(values) {
  if (!Array.isArray(values) || values.length === 0) {
    return { count: 0, sum: 0, min: null, max: null, mean: null, median: null };
  }
  const nums = values.filter((v) => typeof v === 'number' && Number.isFinite(v));
  if (nums.length === 0) {
    return { count: 0, sum: 0, min: null, max: null, mean: null, median: null };
  }
  const sorted = [...nums].sort((a, b) => a - b);
  const sum = sorted.reduce((acc, n) => acc + n, 0);
  return {
    count: sorted.length,
    sum,
    min: sorted[0],
    max: sorted[sorted.length - 1],
    mean: mean(sorted, 3),
    median: median(sorted),
  };
}
