<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_MAP } from '@data/brands';
import { getPlansByBrand, getPlanMetrics } from '@data/plans';
import { formatYuan, formatCycleLabel } from '@lib/pricing';
import AffiliateLink from './AffiliateLink.vue';
import CouponCopyButton from './CouponCopyButton.vue';

const props = defineProps<{ brandId: string }>();
const brand = computed(() => BRAND_MAP[props.brandId]);
const plans = computed(() => getPlansByBrand(props.brandId));
</script>

<template>
  <div v-if="brand" class="ct-brand-header ct-surface">
    <div class="ct-bh-top">
      <div class="ct-bh-tags">
        <span class="ct-code-tag ct-code-tag-accent ct-mono">{{ brand.shortCode }} · RANK #{{ String(brand.rank).padStart(2, '0') }}</span>
        <span v-if="brand.foundedYear" class="ct-code-tag">{{ brand.foundedYear }} 年开业</span>
        <span class="ct-code-tag">核验日期：{{ brand.verifiedDate }}</span>
      </div>
      <div class="ct-bh-actions">
        <CouponCopyButton v-if="brand.coupon" :code="brand.coupon.code" :label="`复制 ${brand.coupon.code}`" />
        <AffiliateLink :brand-id="brand.id" label="前往官网" />
        <a href="/compare/" class="ct-btn ct-btn-secondary">加入对比</a>
      </div>
    </div>

    <p class="ct-bh-summary">{{ brand.summary }}</p>

    <div v-if="brand.securityNote" class="ct-bh-alert">
      安全提示：{{ brand.securityNote }}
    </div>

    <div class="ct-bh-specs">
      <div class="ct-bh-spec">
        <span>线路配置</span>
        <strong>{{ brand.lineType }}</strong>
      </div>
      <div class="ct-bh-spec">
        <span>设备限制</span>
        <strong>{{ brand.deviceLimit }}</strong>
      </div>
      <div class="ct-bh-spec">
        <span>协议兼容</span>
        <strong>{{ brand.protocols.join(' / ') }}</strong>
      </div>
      <div class="ct-bh-spec">
        <span>推荐客户端</span>
        <strong>{{ brand.clientSupport.slice(0, 4).join('、') }}</strong>
      </div>
    </div>

    <div class="ct-bh-plans">
      <div v-for="p in plans" :key="p.id" class="ct-bh-plan">
        <div class="ct-bh-plan-head">
          <strong>{{ p.name }}</strong>
          <span class="ct-code-tag">{{ formatCycleLabel(p.cycle) }}</span>
        </div>
        <div class="ct-bh-plan-price ct-mono">
          {{ formatYuan(getPlanMetrics(p).displayPrice) }}
          <small>{{ p.cycle === 'monthly' ? '/月' : p.cycle === 'yearly' ? '/年' : p.cycle === 'onetime' ? '/一次性' : '' }}</small>
        </div>
        <div class="ct-bh-plan-meta">{{ p.trafficGb ? `${p.trafficGb}GB` : '以结算页为准' }} · {{ getPlanMetrics(p).costNote }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ct-brand-header {
  padding: 22px;
  margin: 16px 0 28px;
  border-radius: 24px;
}

.ct-bh-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.ct-bh-tags,
.ct-bh-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ct-bh-summary {
  margin: 0 0 14px !important;
  font-size: 15px !important;
  line-height: 1.75 !important;
}

.ct-bh-alert {
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--ct-accent-soft);
  border: 1px solid rgba(255, 87, 34, 0.35);
  color: var(--ct-accent-deep);
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 14px;
}

.ct-bh-specs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}

.ct-bh-spec {
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--ct-bg-recessed);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ct-bh-spec span {
  font-size: 11.5px;
  color: var(--ct-ink-muted);
}

.ct-bh-spec strong {
  font-size: 13.5px;
  color: var(--ct-ink-primary);
}

.ct-bh-plans {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 10px;
}

.ct-bh-plan {
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid var(--ct-aluminum-light);
  background: var(--ct-bg-canvas);
}

.ct-bh-plan-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 13.5px;
}

.ct-bh-plan-price {
  font-size: 20px;
  font-weight: 900;
  color: var(--ct-accent-deep);
  margin: 4px 0;
}

.ct-bh-plan-meta {
  font-size: 12px;
  color: var(--ct-ink-secondary);
  line-height: 1.5;
}

@media (max-width: 640px) {
  .ct-bh-specs {
    grid-template-columns: 1fr;
  }
}
</style>
