<script setup lang="ts">
import { PLANS, getPlanMetrics } from '@data/plans';
import { BRAND_MAP } from '@data/brands';
import { formatYuan } from '@lib/pricing';
import AffiliateLink from './AffiliateLink.vue';

const groups = [
  { key: 'monthly', title: '一、月付套餐完整价格表（按月续费）', unit: '/月' },
  { key: 'yearly', title: '二、年付套餐完整价格表（显示真实年付总额与折合月均）', unit: '/年' },
  { key: 'onetime', title: '三、一次性不限时流量包价格表（买断总流量）', unit: '/一次性' },
  { key: 'custom', title: '四、定制静态住宅 IP 产品（周期以结算页为准）', unit: '' },
] as const;
</script>

<template>
  <div class="ct-plans-dir">
    <section v-for="g in groups" :key="g.key" class="ct-plan-group">
      <h2>{{ g.title }}</h2>
      <div class="ct-table-box ct-surface">
        <table class="ct-plans-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>套餐名称</th>
              <th>实付参考价</th>
              <th>流量与周期</th>
              <th>单价口径</th>
              <th>线路 / 优惠</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in PLANS.filter((x) => x.cycle === g.key)" :key="p.id">
              <td>
                <a :href="`/brands/${p.brandId}/`" class="ct-brand-link">{{ BRAND_MAP[p.brandId]?.name }}</a>
              </td>
              <td>{{ p.name }}</td>
              <td class="ct-mono">
                <strong>{{ formatYuan(getPlanMetrics(p).displayPrice) }}{{ g.unit }}</strong>
                <div v-if="getPlanMetrics(p).hasDiscount" class="ct-orig-strike">
                  原价 {{ formatYuan(p.originalPrice) }}
                </div>
              </td>
              <td>{{ p.trafficGb ? `${p.trafficGb}GB` : '以官网为准' }} · {{ p.resetRule }}</td>
              <td class="ct-cost-cell">{{ getPlanMetrics(p).costNote }}</td>
              <td>{{ p.lineType }}</td>
              <td>
                <AffiliateLink :brand-id="p.brandId" label="前往官网" size="sm" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ct-plan-group {
  margin-bottom: 32px;
}

.ct-table-box {
  overflow-x: auto;
  padding: 4px;
}

.ct-plans-table {
  width: 100%;
  min-width: 760px;
  border-collapse: collapse;
  margin: 0 !important;
  border: none !important;
}

.ct-plans-table th,
.ct-plans-table td {
  padding: 11px 12px;
  border-bottom: 1px solid var(--ct-aluminum-light);
  font-size: 13.5px;
  vertical-align: middle;
}

.ct-brand-link {
  font-weight: 800;
  text-decoration: none;
  color: var(--ct-ink-primary);
}

.ct-orig-strike {
  font-size: 11.5px;
  color: var(--ct-ink-muted);
  text-decoration: line-through;
}

.ct-cost-cell {
  font-size: 12.5px;
  color: var(--ct-ink-secondary);
}
</style>
