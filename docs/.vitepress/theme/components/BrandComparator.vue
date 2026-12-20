<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS, BRAND_MAP } from '@data/brands';
import { getPlansByBrand, getPlanMetrics } from '@data/plans';
import { formatYuan, formatCycleLabel } from '@lib/pricing';
import AffiliateLink from './AffiliateLink.vue';
import CouponCopyButton from './CouponCopyButton.vue';

const selectedIds = ref<string[]>(['kuaili', 'jilianyun', 'guangnianti', 'dalaoyun']);

const selectedBrands = computed(() =>
  selectedIds.value.map((id) => BRAND_MAP[id]).filter(Boolean),
);

function toggleBrand(id: string) {
  const idx = selectedIds.value.indexOf(id);
  if (idx >= 0) {
    if (selectedIds.value.length > 1) {
      selectedIds.value.splice(idx, 1);
    }
    return;
  }
  if (selectedIds.value.length < 4) {
    selectedIds.value.push(id);
  } else {
    selectedIds.value = [...selectedIds.value.slice(1), id];
  }
}

function getCycleSummary(brandId: string, cycle: 'monthly' | 'yearly' | 'onetime') {
  const plans = getPlansByBrand(brandId).filter((p) => p.cycle === cycle);
  if (plans.length === 0) return '—';
  return plans
    .map((p) => {
      const m = getPlanMetrics(p);
      const traffic = p.trafficGb ? ` / ${p.trafficGb}GB` : '';
      const unit = cycle === 'monthly' ? '/月' : cycle === 'yearly' ? '/年' : '/一次性';
      return `${p.name}：${formatYuan(m.displayPrice)}${unit}${traffic}`;
    })
    .join('；');
}
</script>

<template>
  <div class="ct-comparator">
    <div class="ct-comp-picker ct-surface">
      <div class="ct-comp-head">
        <div>
          <span class="ct-code-tag ct-code-tag-accent">TOOL 02 · COMPARATOR</span>
          <h2 class="ct-comp-title">选择最多 4 家品牌横向对比（已选 {{ selectedIds.length }}/4）</h2>
        </div>
        <button
          type="button"
          class="ct-btn ct-btn-secondary ct-btn-sm"
          @click="selectedIds = ['kuaili', 'jilianyun', 'guangnianti', 'dalaoyun']"
        >
          重置为前四名
        </button>
      </div>

      <div class="ct-brand-chips" role="group" aria-label="选择要对比的品牌">
        <button
          v-for="b in BRANDS"
          :key="b.id"
          type="button"
          class="ct-chip"
          :class="{ 'is-selected': selectedIds.includes(b.id) }"
          :aria-pressed="selectedIds.includes(b.id)"
          @click="toggleBrand(b.id)"
        >
          <span class="ct-mono">{{ b.shortCode }}</span>
          <span>{{ b.name }}</span>
        </button>
      </div>
    </div>

    <div class="ct-comp-table-wrap ct-surface">
      <table class="ct-comp-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="b in selectedBrands" :key="b.id">
              <div class="ct-th-brand">
                <span class="ct-code-tag">{{ b.shortCode }}</span>
                <a :href="`/brands/${b.slug}/`">{{ b.name }}</a>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>推荐序位</th>
            <td v-for="b in selectedBrands" :key="b.id" class="ct-mono">#{{ b.rank }}</td>
          </tr>
          <tr>
            <th>月付套餐（固定分组）</th>
            <td v-for="b in selectedBrands" :key="b.id">{{ getCycleSummary(b.id, 'monthly') }}</td>
          </tr>
          <tr>
            <th>年付套餐（固定分组）</th>
            <td v-for="b in selectedBrands" :key="b.id">{{ getCycleSummary(b.id, 'yearly') }}</td>
          </tr>
          <tr>
            <th>一次性不限时（固定分组）</th>
            <td v-for="b in selectedBrands" :key="b.id">{{ getCycleSummary(b.id, 'onetime') }}</td>
          </tr>
          <tr>
            <th>线路配置</th>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.lineType }}</td>
          </tr>
          <tr>
            <th>设备限制</th>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.deviceLimit }}</td>
          </tr>
          <tr>
            <th>兼容客户端</th>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.clientSupport.join(' / ') }}</td>
          </tr>
          <tr>
            <th>优惠码与条件</th>
            <td v-for="b in selectedBrands" :key="b.id">
              <div v-if="b.coupon" class="ct-comp-coupon">
                <CouponCopyButton :code="b.coupon.code" label="复制" />
                <div class="ct-comp-coupon-note">{{ b.coupon.applicableNote }}</div>
              </div>
              <span v-else>暂无公开优惠码</span>
            </td>
          </tr>
          <tr>
            <th>官方入口</th>
            <td v-for="b in selectedBrands" :key="b.id">
              <div class="ct-comp-actions">
                <AffiliateLink :brand-id="b.id" label="前往官网" size="sm" />
                <a :href="`/brands/${b.slug}/`" class="ct-btn ct-btn-secondary ct-btn-sm">查看评测</a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.ct-comparator {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 20px 0 32px;
}

.ct-comp-picker {
  padding: 20px;
}

.ct-comp-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.ct-comp-title {
  margin: 8px 0 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 18px !important;
}

.ct-brand-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ct-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 10px;
  border: 1px solid var(--ct-aluminum);
  background: var(--ct-bg-canvas);
  color: var(--ct-ink-secondary);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.ct-chip.is-selected {
  background: var(--ct-accent);
  border-color: var(--ct-accent-deep);
  color: #ffffff;
}

.ct-comp-table-wrap {
  overflow-x: auto;
  padding: 6px;
}

.ct-comp-table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  margin: 0 !important;
  border: none !important;
}

.ct-comp-table th,
.ct-comp-table td {
  padding: 13px 14px;
  border-bottom: 1px solid var(--ct-aluminum-light);
  vertical-align: top;
  font-size: 13.5px;
  line-height: 1.65;
}

.ct-comp-table tbody th {
  width: 150px;
  background: var(--ct-bg-recessed);
  font-weight: 700;
  white-space: nowrap;
}

.ct-th-brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.ct-th-brand a {
  font-size: 16px;
  font-weight: 900;
  text-decoration: none;
  color: var(--ct-ink-primary);
}

.ct-comp-coupon {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ct-comp-coupon-note {
  font-size: 12px;
  color: var(--ct-ink-muted);
}

.ct-comp-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
