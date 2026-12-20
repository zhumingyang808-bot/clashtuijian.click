<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS, getBrandEntryPlan } from '@data/brands';
import { getPlanMetrics } from '@data/plans';
import { formatYuan } from '@lib/pricing';
import AffiliateLink from './AffiliateLink.vue';

const props = withDefaults(
  defineProps<{
    category?:
      | 'all'
      | 'cheap'
      | 'stable'
      | 'high-speed'
      | 'value'
      | 'dedicated'
      | 'monthly'
      | 'yearly'
      | 'unlimited';
    showFilter?: boolean;
  }>(),
  {
    category: 'all',
    showFilter: true,
  },
);

const search = ref('');
const onlyCoupon = ref(false);

const list = computed(() => {
  return BRANDS.filter((b) => {
    if (props.category !== 'all' && !b.categories.includes(props.category)) return false;
    if (onlyCoupon.value && !b.coupon) return false;
    const q = search.value.trim().toLowerCase();
    if (!q) return true;
    return (
      b.name.toLowerCase().includes(q) ||
      b.tagline.toLowerCase().includes(q) ||
      b.lineType.toLowerCase().includes(q)
    );
  });
});

function priceLabel(brandId: string) {
  const plan = getBrandEntryPlan(brandId);
  if (!plan) return '详见官网';
  const m = getPlanMetrics(plan);
  const unit =
    plan.cycle === 'monthly' ? '/月' : plan.cycle === 'yearly' ? '/年' : plan.cycle === 'onetime' ? '/一次性' : '';
  return `${formatYuan(m.displayPrice)}${unit}`;
}
</script>

<template>
  <div class="ct-brand-dir">
    <div v-if="showFilter" class="ct-dir-filter ct-surface">
      <input
        v-model="search"
        type="search"
        class="ct-dir-input"
        placeholder="按品牌名、线路（IEPL/VLESS）或套餐特点筛选…"
        aria-label="筛选品牌"
      />
      <label class="ct-dir-check">
        <input v-model="onlyCoupon" type="checkbox" />
        <span>仅看有核验优惠码</span>
      </label>
      <span class="ct-mono ct-code-tag">共 {{ list.length }} 家</span>
    </div>

    <div class="ct-brand-grid">
      <article v-for="b in list" :key="b.id" class="ct-bcard ct-surface">
        <div class="ct-bcard-top">
          <span class="ct-code-tag ct-mono">{{ b.shortCode }} · #{{ String(b.rank).padStart(2, '0') }}</span>
          <span class="ct-mono ct-bcard-price">{{ priceLabel(b.id) }}</span>
        </div>
        <h3 class="ct-bcard-name"><a :href="`/brands/${b.slug}/`">{{ b.name }}</a></h3>
        <p class="ct-bcard-tag">{{ b.tagline }}</p>
        <div class="ct-bcard-line">{{ b.lineType }}</div>
        <div class="ct-bcard-foot">
          <AffiliateLink :brand-id="b.id" label="前往官网" size="sm" />
          <a :href="`/brands/${b.slug}/`" class="ct-btn ct-btn-secondary ct-btn-sm">查看评测</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.ct-brand-dir {
  margin: 20px 0 32px;
}

.ct-dir-filter {
  padding: 14px 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.ct-dir-input {
  flex: 1;
  min-width: 220px;
  padding: 9px 14px;
  border-radius: 10px;
  border: 1px solid var(--ct-aluminum);
  background: var(--ct-bg-canvas);
  color: var(--ct-ink-primary);
  font-size: 14px;
}

.ct-dir-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

.ct-brand-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 14px;
}

.ct-bcard {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ct-bcard-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ct-bcard-price {
  font-size: 17px;
  font-weight: 900;
  color: var(--ct-accent-deep);
}

.ct-bcard-name {
  margin: 2px 0 0 !important;
  font-size: 18px !important;
  font-weight: 900 !important;
}

.ct-bcard-name a {
  text-decoration: none;
  color: var(--ct-ink-primary);
}

.ct-bcard-tag {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--ct-ink-secondary);
}

.ct-bcard-line {
  font-size: 12px;
  color: var(--ct-ink-muted);
}

.ct-bcard-foot {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  gap: 8px;
}
</style>
