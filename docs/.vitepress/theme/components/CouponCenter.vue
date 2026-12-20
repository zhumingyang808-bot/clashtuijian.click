<script setup lang="ts">
import { ref, computed } from 'vue';
import { COUPON_BRANDS, getBrandEntryPlan } from '@data/brands';
import { formatYuan } from '@lib/pricing';
import AffiliateLink from './AffiliateLink.vue';
import CouponCopyButton from './CouponCopyButton.vue';

const filterQuery = ref('');

const filtered = computed(() => {
  const q = filterQuery.value.trim().toLowerCase();
  if (!q) return COUPON_BRANDS;
  return COUPON_BRANDS.filter(
    (b) =>
      b.name.toLowerCase().includes(q) ||
      (b.coupon?.code.toLowerCase().includes(q) ?? false) ||
      b.tagline.toLowerCase().includes(q),
  );
});

function entryPriceLabel(brandId: string) {
  const plan = getBrandEntryPlan(brandId);
  if (!plan) return '详见官网';
  const active = plan.discountedPrice ?? plan.originalPrice;
  const suffix =
    plan.cycle === 'monthly' ? '/月' : plan.cycle === 'yearly' ? '/年' : plan.cycle === 'onetime' ? '/一次性' : '';
  return plan.discountedPrice
    ? `折后 ${formatYuan(active)}${suffix}（原价 ${formatYuan(plan.originalPrice)}）`
    : `${formatYuan(active)}${suffix}`;
}
</script>

<template>
  <div class="ct-coupon-center">
    <div class="ct-coupon-toolbar ct-surface">
      <input
        v-model="filterQuery"
        type="search"
        class="ct-coupon-search"
        placeholder="输入品牌名或优惠码筛选（例如：快狸、kl888、极连云、星岛梦）…"
        aria-label="筛选优惠码"
      />
      <span class="ct-mono ct-code-tag">当前显示 {{ filtered.length }} / {{ COUPON_BRANDS.length }} 组</span>
    </div>

    <div class="ct-coupon-grid">
      <article v-for="b in filtered" :key="b.id" class="ct-coupon-card ct-surface">
        <div class="ct-coupon-card-head">
          <div>
            <span class="ct-code-tag">{{ b.shortCode }}</span>
            <h3 class="ct-coupon-brand">
              <a :href="`/brands/${b.slug}/`">{{ b.name }}</a>
            </h3>
          </div>
          <span v-if="b.coupon" class="ct-code-tag ct-code-tag-accent">{{ b.coupon.discountLabel }}</span>
        </div>

        <div class="ct-coupon-price ct-mono">{{ entryPriceLabel(b.id) }}</div>
        <p v-if="b.coupon" class="ct-coupon-note">{{ b.coupon.applicableNote }}</p>

        <div class="ct-coupon-card-foot">
          <CouponCopyButton v-if="b.coupon" :code="b.coupon.code" label="复制" />
          <AffiliateLink :brand-id="b.id" label="前往官网" size="sm" />
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.ct-coupon-center {
  margin: 20px 0 36px;
}

.ct-coupon-toolbar {
  padding: 14px 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.ct-coupon-search {
  flex: 1;
  min-width: 220px;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid var(--ct-aluminum);
  background: var(--ct-bg-canvas);
  color: var(--ct-ink-primary);
  font-size: 14px;
}

.ct-coupon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
}

.ct-coupon-card {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ct-coupon-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.ct-coupon-brand {
  margin: 6px 0 0 !important;
  font-size: 18px !important;
  font-weight: 900 !important;
}

.ct-coupon-brand a {
  text-decoration: none;
  color: var(--ct-ink-primary);
}

.ct-coupon-price {
  font-size: 14px;
  font-weight: 700;
  color: var(--ct-accent-deep);
}

.ct-coupon-note {
  margin: 0;
  font-size: 13px;
  line-height: 1.65;
  color: var(--ct-ink-secondary);
}

.ct-coupon-card-foot {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
</style>
