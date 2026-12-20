/**
 * 统一计费与单价计算模块
 * 严格区分月付、年付折合月均、一次性单价、折扣与倍率核算
 */

export type BillingCycle = 'monthly' | 'yearly' | 'onetime' | 'custom';

export interface PlanPricingInput {
  price: number;
  discountedPrice?: number;
  cycle: BillingCycle;
  trafficGb?: number; // 月流量（月付/年付每月）或总流量（一次性）
  yearlyTotalTrafficGb?: number; // 仅在已确认全年刷新次数时填写
  multiplier?: number;
}

export interface PlanCostMetrics {
  displayPrice: number;
  originalPrice: number;
  hasDiscount: boolean;
  monthlyEquivalent: number | null;
  pricePerGb: number | null;
  effectiveTrafficGb: number | null;
  costNote: string;
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function formatYuan(amount: number): string {
  const fixed = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  return `¥${fixed}`;
}

export function formatCycleLabel(cycle: BillingCycle): string {
  switch (cycle) {
    case 'monthly':
      return '月付';
    case 'yearly':
      return '年付';
    case 'onetime':
      return '一次性';
    default:
      return '定制/待确认周期';
  }
}

export function computePlanMetrics(input: PlanPricingInput): PlanCostMetrics {
  const hasDiscount =
    typeof input.discountedPrice === 'number' &&
    input.discountedPrice > 0 &&
    input.discountedPrice < input.price;
  const activePrice = hasDiscount ? input.discountedPrice! : input.price;
  const mult = input.multiplier && input.multiplier > 0 ? input.multiplier : 1;

  if (input.cycle === 'monthly') {
    const effectiveTrafficGb =
      typeof input.trafficGb === 'number' && input.trafficGb > 0
        ? round2(input.trafficGb / mult)
        : null;
    const pricePerGb =
      effectiveTrafficGb !== null ? round2(activePrice / effectiveTrafficGb) : null;
    return {
      displayPrice: activePrice,
      originalPrice: input.price,
      hasDiscount,
      monthlyEquivalent: activePrice,
      pricePerGb,
      effectiveTrafficGb,
      costNote:
        pricePerGb !== null
          ? `月付折算约 ${formatYuan(pricePerGb)}/GB`
          : '流量额度未公开，不参与每 GB 单价排序',
    };
  }

  if (input.cycle === 'yearly') {
    const monthlyEquivalent = round2(activePrice / 12);
    const totalGb =
      typeof input.yearlyTotalTrafficGb === 'number' && input.yearlyTotalTrafficGb > 0
        ? input.yearlyTotalTrafficGb
        : null;
    const effectiveTrafficGb = totalGb !== null ? round2(totalGb / mult) : null;
    const pricePerGb =
      effectiveTrafficGb !== null ? round2(activePrice / effectiveTrafficGb) : null;
    return {
      displayPrice: activePrice,
      originalPrice: input.price,
      hasDiscount,
      monthlyEquivalent,
      pricePerGb,
      effectiveTrafficGb,
      costNote:
        pricePerGb !== null
          ? `年付折合月均 ${formatYuan(monthlyEquivalent)}/月，全年折算约 ${formatYuan(pricePerGb)}/GB`
          : `年付折合月均 ${formatYuan(monthlyEquivalent)}/月`,
    };
  }

  if (input.cycle === 'onetime') {
    const effectiveTrafficGb =
      typeof input.trafficGb === 'number' && input.trafficGb > 0
        ? round2(input.trafficGb / mult)
        : null;
    const pricePerGb =
      effectiveTrafficGb !== null ? round2(activePrice / effectiveTrafficGb) : null;
    return {
      displayPrice: activePrice,
      originalPrice: input.price,
      hasDiscount,
      monthlyEquivalent: null,
      pricePerGb,
      effectiveTrafficGb,
      costNote:
        pricePerGb !== null
          ? `一次性总流量折算约 ${formatYuan(pricePerGb)}/GB`
          : '一次性总流量未公开，不参与每 GB 单价排序',
    };
  }

  return {
    displayPrice: activePrice,
    originalPrice: input.price,
    hasDiscount,
    monthlyEquivalent: null,
    pricePerGb: null,
    effectiveTrafficGb: null,
    costNote: '周期以结算页面为准，不参与常规月付单价排序',
  };
}

export function calcDiscountedPrice(originalPrice: number, discountRate: number): number {
  return round2(originalPrice * discountRate);
}
