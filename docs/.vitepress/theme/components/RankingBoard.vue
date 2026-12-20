<script setup lang="ts">
import { BRANDS, getBrandEntryPlan } from '@data/brands';
import { getPlansByBrand, getPlanMetrics } from '@data/plans';
import { formatYuan, formatCycleLabel } from '@lib/pricing';
import AffiliateLink from './AffiliateLink.vue';
import CouponCopyButton from './CouponCopyButton.vue';

const top1 = BRANDS[0];
const top23 = BRANDS.slice(1, 3);
const rank46 = BRANDS.slice(3, 6);
const rankRest = BRANDS.slice(6);

function brandPriceText(brandId: string) {
  const plan = getBrandEntryPlan(brandId);
  if (!plan) return '详见官网';
  const m = getPlanMetrics(plan);
  const suffix =
    plan.cycle === 'monthly' ? '/月' : plan.cycle === 'yearly' ? '/年' : plan.cycle === 'onetime' ? '/一次性' : '';
  return `${formatYuan(m.displayPrice)}${suffix}`;
}

function brandTrafficText(brandId: string) {
  const plan = getBrandEntryPlan(brandId);
  if (!plan) return '详见官网';
  return plan.trafficGb ? `${plan.trafficGb}GB (${formatCycleLabel(plan.cycle)})` : formatCycleLabel(plan.cycle);
}
</script>

<template>
  <div class="ct-ranking-board">
    <!-- NO.1 独立大型工业产品展台：快狸 -->
    <section class="ct-rank-hero ct-surface">
      <div class="ct-rank-hero-head">
        <div class="ct-rank-hero-id">
          <!-- 独立原创几何狐狸编辑图标 -->
          <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true" class="ct-fox-emblem">
            <rect width="48" height="48" rx="14" fill="#242622" />
            <polygon points="11,13 20,21 13,26" fill="#FF5722" />
            <polygon points="37,13 28,21 35,26" fill="#FF5722" />
            <polygon points="13,24 35,24 24,38" fill="#F5F3ED" />
            <circle cx="24" cy="35" r="2.2" fill="#242622" />
          </svg>
          <div>
            <div class="ct-rank-tags">
              <span class="ct-code-tag ct-code-tag-accent">RANK #01 · 编辑首选</span>
              <span class="ct-code-tag ct-mono">{{ top1.shortCode }}</span>
            </div>
            <h2 class="ct-rank-brand-h2">
              <a :href="`/brands/${top1.slug}/`">{{ top1.name }}</a>
            </h2>
          </div>
        </div>
        <div class="ct-rank-hero-price">
          <div class="ct-mono ct-price-big">¥17.60<span>/月起</span></div>
          <div class="ct-price-note">小狸基础版 8 折参考价 · 150GB · 全节点 1×</div>
        </div>
      </div>

      <p class="ct-rank-summary">{{ top1.summary }}</p>

      <div class="ct-rank-plans-mini">
        <div v-for="p in getPlansByBrand('kuaili').slice(0, 6)" :key="p.id" class="ct-mini-spec">
          <div class="ct-mini-spec-name">{{ p.name }}</div>
          <div class="ct-mini-spec-val ct-mono">
            {{ formatYuan(getPlanMetrics(p).displayPrice) }}
            <small>{{ p.cycle === 'monthly' ? '/月' : p.cycle === 'yearly' ? '/年' : '/一次性' }}</small>
          </div>
          <div class="ct-mini-spec-sub">{{ p.trafficGb ? `${p.trafficGb}GB` : '见官网' }}</div>
        </div>
      </div>

      <div class="ct-rank-hero-foot">
        <CouponCopyButton code="kl888" label="复制 8 折码 kl888" />
        <div class="ct-foot-btns">
          <AffiliateLink brand-id="kuaili" label="前往官网" />
          <a href="/brands/kuaili/" class="ct-btn ct-btn-secondary">查看评测</a>
          <a href="/compare/" class="ct-btn ct-btn-secondary">加入对比</a>
        </div>
      </div>
    </section>

    <!-- NO.2 & NO.3 双独立产品展台 -->
    <div class="ct-rank-23">
      <article v-for="b in top23" :key="b.id" class="ct-pedestal ct-surface">
        <div class="ct-pedestal-head">
          <span class="ct-code-tag ct-code-tag-accent ct-mono">RANK #0{{ b.rank }} · {{ b.shortCode }}</span>
          <span class="ct-mono ct-pedestal-price">{{ brandPriceText(b.id) }}</span>
        </div>
        <h3 class="ct-pedestal-name"><a :href="`/brands/${b.slug}/`">{{ b.name }}</a></h3>
        <p class="ct-pedestal-desc">{{ b.summary }}</p>
        <div class="ct-pedestal-specs">
          <div v-for="p in getPlansByBrand(b.id)" :key="p.id" class="ct-pedestal-plan">
            <strong>{{ p.name }}</strong>
            <span class="ct-mono">{{ formatYuan(getPlanMetrics(p).displayPrice) }} · {{ p.trafficGb ? `${p.trafficGb}GB` : '见官网' }}</span>
          </div>
        </div>
        <div class="ct-pedestal-foot">
          <CouponCopyButton v-if="b.coupon" :code="b.coupon.code" label="复制" />
          <div class="ct-foot-btns">
            <AffiliateLink :brand-id="b.id" label="前往官网" size="sm" />
            <a :href="`/brands/${b.slug}/`" class="ct-btn ct-btn-secondary ct-btn-sm">查看评测</a>
          </div>
        </div>
      </article>
    </div>

    <!-- NO.4–NO.6 紧凑工业规格展示台 -->
    <div class="ct-rank-46">
      <article v-for="b in rank46" :key="b.id" class="ct-bench-card ct-surface">
        <div class="ct-pedestal-head">
          <span class="ct-code-tag ct-mono">RANK #0{{ b.rank }} · {{ b.shortCode }}</span>
          <span class="ct-mono ct-bench-price">{{ brandPriceText(b.id) }}</span>
        </div>
        <h3 class="ct-bench-name"><a :href="`/brands/${b.slug}/`">{{ b.name }}</a></h3>
        <div class="ct-bench-meta">{{ brandTrafficText(b.id) }} · {{ b.lineType }}</div>
        <p class="ct-bench-desc">{{ b.tagline }}</p>
        <div class="ct-bench-foot">
          <AffiliateLink :brand-id="b.id" label="前往官网" size="sm" />
          <a :href="`/brands/${b.slug}/`" class="ct-btn ct-btn-secondary ct-btn-sm">查看评测</a>
        </div>
      </article>
    </div>

    <!-- NO.7–NO.30 高可读横向工业目录 -->
    <div class="ct-dir-wrap ct-surface">
      <div class="ct-dir-head">
        <span class="ct-code-tag">CATALOG #07 – #30</span>
        <h3>全部收录品牌横向规格目录</h3>
      </div>
      <div class="ct-dir-list">
        <div v-for="b in rankRest" :key="b.id" class="ct-dir-row">
          <div class="ct-dir-col-id ct-mono">
            <strong>#{{ String(b.rank).padStart(2, '0') }}</strong>
            <span>{{ b.shortCode }}</span>
          </div>
          <div class="ct-dir-col-name">
            <a :href="`/brands/${b.slug}/`" class="ct-dir-brand">{{ b.name }}</a>
            <div class="ct-dir-tag">{{ b.tagline }}</div>
          </div>
          <div class="ct-dir-col-price ct-mono">
            <strong>{{ brandPriceText(b.id) }}</strong>
            <span>{{ brandTrafficText(b.id) }}</span>
          </div>
          <div class="ct-dir-col-coupon">
            <CouponCopyButton v-if="b.coupon" :code="b.coupon.code" label="复制" />
            <span v-else class="ct-muted-txt">无优惠码</span>
          </div>
          <div class="ct-dir-col-actions">
            <AffiliateLink :brand-id="b.id" label="前往官网" size="sm" />
            <a :href="`/brands/${b.slug}/`" class="ct-btn ct-btn-secondary ct-btn-sm">档案</a>
          </div>
        </div>
      </div>
    </div>

    <p class="ct-disclosure">
      编辑说明：本排行榜展示 Clash推荐官 编辑部整理与推荐的 30 家品牌顺序，并同步列明每家品牌的核验价格、周期与优惠条件；点击「前往官网」将通过独立推广入口打开服务商官方站点。更多规则请参阅 <a href="/editorial-policy/">编辑方法与披露说明</a>。
    </p>
  </div>
</template>

<style scoped>
.ct-ranking-board {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 20px 0 36px;
}

.ct-rank-hero {
  padding: 24px;
  border-radius: var(--ct-radius-panel);
  border: 2px solid var(--ct-accent);
}

.ct-rank-hero-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.ct-rank-hero-id {
  display: flex;
  align-items: center;
  gap: 14px;
}

.ct-fox-emblem {
  flex-shrink: 0;
}

.ct-rank-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ct-rank-brand-h2 {
  margin: 6px 0 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 26px !important;
}

.ct-rank-brand-h2 a {
  text-decoration: none;
  color: var(--ct-ink-primary);
}

.ct-rank-hero-price {
  text-align: right;
}

.ct-price-big {
  font-size: 30px;
  font-weight: 900;
  color: var(--ct-accent-deep);
}

.ct-price-big span {
  font-size: 14px;
  color: var(--ct-ink-muted);
}

.ct-price-note {
  font-size: 12.5px;
  color: var(--ct-ink-secondary);
}

.ct-rank-summary {
  margin: 14px 0 16px;
  font-size: 14.5px;
  line-height: 1.75;
}

.ct-rank-plans-mini {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 18px;
}

.ct-mini-spec {
  padding: 11px 12px;
  border-radius: 12px;
  background: var(--ct-bg-recessed);
  border: 1px solid var(--ct-aluminum-light);
}

.ct-mini-spec-name {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ct-ink-primary);
}

.ct-mini-spec-val {
  font-size: 17px;
  font-weight: 900;
  color: var(--ct-accent-deep);
  margin: 3px 0;
}

.ct-mini-spec-sub {
  font-size: 11.5px;
  color: var(--ct-ink-muted);
}

.ct-rank-hero-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ct-foot-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ct-rank-23 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.ct-pedestal {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ct-pedestal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ct-pedestal-price,
.ct-bench-price {
  font-size: 20px;
  font-weight: 900;
  color: var(--ct-accent-deep);
}

.ct-pedestal-name,
.ct-bench-name {
  margin: 0 !important;
  font-size: 20px !important;
  font-weight: 900 !important;
}

.ct-pedestal-name a,
.ct-bench-name a {
  text-decoration: none;
  color: var(--ct-ink-primary);
}

.ct-pedestal-desc,
.ct-bench-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ct-ink-secondary);
}

.ct-pedestal-specs {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ct-pedestal-plan {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--ct-bg-recessed);
  font-size: 12.5px;
}

.ct-pedestal-foot,
.ct-bench-foot {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ct-rank-46 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.ct-bench-card {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ct-bench-meta {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ct-ink-muted);
}

.ct-dir-wrap {
  padding: 20px;
}

.ct-dir-head {
  margin-bottom: 14px;
}

.ct-dir-head h3 {
  margin: 8px 0 0 !important;
}

.ct-dir-list {
  display: flex;
  flex-direction: column;
}

.ct-dir-row {
  display: grid;
  grid-template-columns: 76px minmax(180px, 1.5fr) 150px 150px 165px;
  align-items: center;
  gap: 12px;
  padding: 14px 0;
  border-top: 1px solid var(--ct-aluminum-light);
}

.ct-dir-col-id {
  display: flex;
  flex-direction: column;
  font-size: 13px;
}

.ct-dir-col-id span {
  font-size: 11px;
  color: var(--ct-ink-muted);
}

.ct-dir-brand {
  font-size: 16px;
  font-weight: 900;
  text-decoration: none;
  color: var(--ct-ink-primary);
}

.ct-dir-tag {
  font-size: 12.5px;
  color: var(--ct-ink-secondary);
  margin-top: 2px;
}

.ct-dir-col-price {
  display: flex;
  flex-direction: column;
  font-size: 14.5px;
  color: var(--ct-accent-deep);
}

.ct-dir-col-price span {
  font-size: 11.5px;
  color: var(--ct-ink-muted);
}

.ct-dir-col-actions {
  display: flex;
  gap: 6px;
  justify-content: flex-end;
}

.ct-muted-txt {
  font-size: 12px;
  color: var(--ct-ink-muted);
}

.ct-disclosure {
  font-size: 13px;
  color: var(--ct-ink-muted);
  line-height: 1.7;
  margin: 4px 0 0;
}

@media (max-width: 980px) {
  .ct-rank-23,
  .ct-rank-46,
  .ct-rank-plans-mini {
    grid-template-columns: 1fr;
  }
  .ct-dir-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  .ct-dir-col-actions {
    justify-content: flex-start;
  }
}
</style>
