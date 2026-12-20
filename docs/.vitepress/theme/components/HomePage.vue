<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS, TOP_SIX_BRANDS, COUPON_BRANDS, getBrandEntryPlan } from '@data/brands';
import { PLANS, getPlanMetrics } from '@data/plans';
import { ARTICLES } from '@data/articles';
import { CLIENTS, AI_TOOLS } from '@data/clients';
import { FAQ_120 } from '@data/faq120';
import { formatYuan } from '@lib/pricing';
import IndustrialTerminal3D from './IndustrialTerminal3D.vue';
import AffiliateLink from './AffiliateLink.vue';
import CouponCopyButton from './CouponCopyButton.vue';

const activeCycleTab = ref<'monthly' | 'yearly' | 'onetime'>('monthly');

const cyclePlans = computed(() =>
  PLANS.filter((p) => p.cycle === activeCycleTab.value).slice(0, 6),
);

const kuaili = TOP_SIX_BRANDS[0];
const pillarArticles = ARTICLES.slice(0, 6);
const troubleshootArticles = ARTICLES.filter((a) => a.group === 'E');
const featuredFaqs = FAQ_120.slice(0, 6);

const scenarioCards = [
  { code: 'SC-01', title: '每月 20 元以内预算', desc: '梳理 ¥15–¥20 档位真实月付配置与单价口径。', link: '/airport/cheap/' },
  { code: 'SC-02', title: '追求晚高峰稳定与专线', desc: '聚焦 IEPL / IPLC 专线与国内多线入口判断方法。', link: '/airport/dedicated/' },
  { code: 'SC-03', title: '低频备用与不限时流量', desc: '不按月清零的一次性流量包单价与风险核算。', link: '/airport/unlimited/' },
  { code: 'SC-04', title: 'AI 工具与跨境办公', desc: 'ChatGPT / Claude / Gemini 地区分流与静态家宽方案。', link: '/ai/' },
];

function entrySummary(brandId: string) {
  const plan = getBrandEntryPlan(brandId);
  if (!plan) return { price: '详见官网', traffic: '以官网为准', cycle: '' };
  const m = getPlanMetrics(plan);
  const unit =
    plan.cycle === 'monthly' ? '/月' : plan.cycle === 'yearly' ? '/年' : plan.cycle === 'onetime' ? '/一次性' : '';
  return {
    price: `${formatYuan(m.displayPrice)}${unit}`,
    traffic: plan.trafficGb ? `${plan.trafficGb}GB` : '以结算页为准',
    cycle: plan.name,
  };
}
</script>

<template>
  <div class="ct-home">
    <!-- 01–03：旗舰首屏（精简留白 + 中文橙色标签 + 双色语义 H1 + 原创 3D 订阅控制台） -->
    <section class="ct-hero">
      <div class="ct-container">
        <div class="ct-hero-grid">
          <div class="ct-hero-copy">
            <span class="ct-code-tag ct-code-tag-accent">2027 年度选购前瞻</span>
            <h1 class="ct-hero-h1">
              Clash<span class="ct-h1-accent">机场推荐</span>与排行榜
            </h1>
            <p class="ct-hero-sub">2027 Clash机场选购前瞻 · 高速、稳定、性价比</p>
            <p class="ct-hero-desc">
              精选30家机场品牌，对比月付、年付与不限时流量套餐，了解节点线路、客户端支持及专属优惠信息。
            </p>

            <div class="ct-hero-cta">
              <a href="/ranking/" class="ct-btn ct-btn-primary">查看机场排行榜</a>
              <a href="/plans/" class="ct-btn ct-btn-secondary">比较订阅套餐</a>
              <a href="/coupons/" class="ct-btn ct-btn-dark">领取机场优惠码</a>
            </div>

            <div class="ct-hero-metrics">
              <div class="ct-metric-box">
                <strong class="ct-mono">{{ BRANDS.length }}</strong>
                <span>家精选机场</span>
              </div>
              <div class="ct-metric-box">
                <strong class="ct-mono">{{ PLANS.length }}</strong>
                <span>款订阅套餐</span>
              </div>
              <div class="ct-metric-box">
                <strong class="ct-mono">{{ COUPON_BRANDS.length }}</strong>
                <span>组优惠码</span>
              </div>
              <div class="ct-metric-box">
                <strong class="ct-mono">{{ ARTICLES.length }}</strong>
                <span>篇原创指南</span>
              </div>
            </div>
          </div>

          <div class="ct-hero-terminal">
            <IndustrialTerminal3D />
          </div>
        </div>
      </div>
    </section>

    <!-- 04–05：编辑精选快狸 + 前六家品牌横向工业规格台（第二屏核心差异） -->
    <section class="ct-section">
      <div class="ct-container">
        <div class="ct-sec-head">
          <div>
            <span class="ct-code-tag ct-code-tag-accent">SECTION 02 · TOP 06 SPECIFICATIONS</span>
            <h2 class="ct-sec-title">编辑精选前六品牌横向规格台</h2>
            <p class="ct-sec-sub">
              清晰呈现前六名品牌的起步价格、流量额度、线路类型与优惠码差异。推荐顺序为编辑综合推荐，客观单价与周期均分开列示。
            </p>
          </div>
          <a href="/ranking/" class="ct-btn ct-btn-secondary ct-btn-sm">进入完整 30 家排行榜 →</a>
        </div>

        <!-- 编辑首选快狸重点展台 -->
        <div class="ct-featured-kuaili ct-surface">
          <div class="ct-kuaili-left">
            <div class="ct-kuaili-badges">
              <span class="ct-code-tag ct-code-tag-accent">NO.01 · 编辑首选</span>
              <span class="ct-code-tag ct-mono">{{ kuaili.shortCode }}</span>
              <span class="ct-code-tag">2023 年运营 · 全节点 1 倍倍率</span>
            </div>
            <h3 class="ct-kuaili-title">快狸 — IEPL/IPLC 双线体系与完整多周期矩阵</h3>
            <p class="ct-kuaili-desc">{{ kuaili.summary }}</p>
            <div class="ct-kuaili-pills">
              <span v-for="h in kuaili.highlights" :key="h" class="ct-spec-pill">{{ h }}</span>
            </div>
          </div>

          <div class="ct-kuaili-right">
            <div class="ct-kuaili-price-panel">
              <div class="ct-mono ct-panel-label">小狸基础版 · 8 折参考价</div>
              <div class="ct-panel-price ct-mono">¥17.60<span>/月</span></div>
              <div class="ct-panel-meta">原价 ¥22/月 · 每 30 天 150GB · 不限设备</div>
            </div>
            <div class="ct-kuaili-actions">
              <CouponCopyButton code="kl888" label="复制 kl888" />
              <div class="ct-btn-row">
                <AffiliateLink brand-id="kuaili" label="前往官网" />
                <a href="/brands/kuaili/" class="ct-btn ct-btn-secondary">查看评测</a>
              </div>
            </div>
          </div>
        </div>

        <!-- 前六品牌横向规格对比条 -->
        <div class="ct-top6-grid">
          <article v-for="b in TOP_SIX_BRANDS" :key="b.id" class="ct-spec-card ct-surface">
            <div class="ct-spec-card-top">
              <span class="ct-code-tag ct-mono">{{ b.shortCode }}</span>
              <span class="ct-rank-num ct-mono">RANK #0{{ b.rank }}</span>
            </div>
            <h3 class="ct-spec-brand">
              <a :href="`/brands/${b.slug}/`">{{ b.name }}</a>
            </h3>
            <div class="ct-spec-price ct-mono">{{ entrySummary(b.id).price }}</div>
            <div class="ct-spec-plan">{{ entrySummary(b.id).cycle }} · {{ entrySummary(b.id).traffic }}</div>
            <p class="ct-spec-line">{{ b.lineType }}</p>
            <div class="ct-spec-foot">
              <AffiliateLink :brand-id="b.id" label="前往官网" size="sm" />
              <a :href="`/brands/${b.slug}/`" class="ct-btn ct-btn-secondary ct-btn-sm">查看套餐</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 06–07：月付 / 年付 / 不限时固定三周期套餐专栏（第三屏真实比较依据） -->
    <section class="ct-section ct-section-alt">
      <div class="ct-container">
        <div class="ct-sec-head">
          <div>
            <span class="ct-code-tag">SECTION 03 · FIXED BILLING CYCLES</span>
            <h2 class="ct-sec-title">月付 · 年付 · 不限时流量套餐专栏</h2>
            <p class="ct-sec-sub">
              严格按「月付 → 年付 → 一次性」分周期展示，不混排不同计费周期，不将年付折算价冒充实际月付价。
            </p>
          </div>
          <div class="ct-cycle-tabs" role="tablist" aria-label="按计费周期切换套餐">
            <button
              type="button"
              role="tab"
              :aria-selected="activeCycleTab === 'monthly'"
              class="ct-btn ct-btn-sm"
              :class="activeCycleTab === 'monthly' ? 'ct-btn-primary' : 'ct-btn-secondary'"
              @click="activeCycleTab = 'monthly'"
            >
              月付套餐
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeCycleTab === 'yearly'"
              class="ct-btn ct-btn-sm"
              :class="activeCycleTab === 'yearly' ? 'ct-btn-primary' : 'ct-btn-secondary'"
              @click="activeCycleTab = 'yearly'"
            >
              年付套餐
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeCycleTab === 'onetime'"
              class="ct-btn ct-btn-sm"
              :class="activeCycleTab === 'onetime' ? 'ct-btn-primary' : 'ct-btn-secondary'"
              @click="activeCycleTab = 'onetime'"
            >
              一次性不限时
            </button>
          </div>
        </div>

        <div class="ct-plan-grid">
          <article v-for="plan in cyclePlans" :key="plan.id" class="ct-plan-card ct-surface">
            <div class="ct-plan-head">
              <span class="ct-code-tag">{{ BRANDS.find((b) => b.id === plan.brandId)?.name }}</span>
              <span class="ct-mono ct-plan-traffic">{{ plan.trafficGb ? `${plan.trafficGb}GB` : '见官网' }}</span>
            </div>
            <h3 class="ct-plan-name">{{ plan.name }}</h3>
            <div class="ct-plan-price ct-mono">
              {{ formatYuan(getPlanMetrics(plan).displayPrice) }}
              <span>{{ plan.cycle === 'monthly' ? '/月' : plan.cycle === 'yearly' ? '/年' : '/一次性' }}</span>
            </div>
            <p class="ct-plan-cost">{{ getPlanMetrics(plan).costNote }}</p>
            <p class="ct-plan-reset">{{ plan.resetRule }}</p>
            <div class="ct-plan-actions">
              <AffiliateLink :brand-id="plan.brandId" label="立即注册" size="sm" />
              <a :href="`/brands/${plan.brandId}/`" class="ct-btn ct-btn-secondary ct-btn-sm">详情</a>
            </div>
          </article>
        </div>

        <div class="ct-center-action">
          <a href="/plans/" class="ct-btn ct-btn-secondary">查看全部 {{ PLANS.length }} 档套餐完整价格表</a>
          <a href="/compare/" class="ct-btn ct-btn-dark">启动多品牌横向比较器</a>
        </div>
      </div>
    </section>

    <!-- 08–09：独家优惠码专区 + 分需求选购指南 -->
    <section class="ct-section">
      <div class="ct-container">
        <div class="ct-dual-layout">
          <div class="ct-dual-col">
            <span class="ct-code-tag ct-code-tag-accent">SECTION 04 · COUPON VAULT</span>
            <h2 class="ct-sec-title">独家优惠码专区（{{ COUPON_BRANDS.length }} 组）</h2>
            <p class="ct-sec-sub">一键复制并在结算页核验实付折扣，避免混淆邀请码与优惠码。</p>
            <div class="ct-mini-coupons">
              <div v-for="b in COUPON_BRANDS.slice(0, 6)" :key="b.id" class="ct-mini-coupon-row ct-surface">
                <div>
                  <strong><a :href="`/brands/${b.slug}/`">{{ b.name }}</a></strong>
                  <div class="ct-mini-note">{{ b.coupon?.discountLabel }}</div>
                </div>
                <div class="ct-mini-right">
                  <CouponCopyButton v-if="b.coupon" :code="b.coupon.code" label="复制" />
                  <AffiliateLink :brand-id="b.id" label="官网" size="sm" />
                </div>
              </div>
            </div>
            <div style="margin-top: 16px;">
              <a href="/coupons/" class="ct-btn ct-btn-secondary ct-btn-sm">查看全部 {{ COUPON_BRANDS.length }} 组优惠码 →</a>
            </div>
          </div>

          <div class="ct-dual-col">
            <span class="ct-code-tag">SECTION 05 · DECISION PATHS</span>
            <h2 class="ct-sec-title">按使用场景快速选型</h2>
            <p class="ct-sec-sub">不同预算、设备数量与网络目标对应不同套餐形态，直达对应专题。</p>
            <div class="ct-scenario-list">
              <a v-for="sc in scenarioCards" :key="sc.code" :href="sc.link" class="ct-scenario-card ct-surface">
                <span class="ct-code-tag ct-mono">{{ sc.code }}</span>
                <h3>{{ sc.title }}</h3>
                <p>{{ sc.desc }}</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 10：30 家品牌档案快速索引 -->
    <section class="ct-section ct-section-alt">
      <div class="ct-container">
        <div class="ct-sec-head">
          <div>
            <span class="ct-code-tag">SECTION 06 · 30 BRANDS ARCHIVE</span>
            <h2 class="ct-sec-title">30 家 Clash 机场品牌档案索引</h2>
            <p class="ct-sec-sub">每家品牌均建有独立评测与套餐档案，编号与排行榜保持一致。</p>
          </div>
          <a href="/brands/" class="ct-btn ct-btn-secondary ct-btn-sm">打开完整品牌数据库 →</a>
        </div>

        <div class="ct-brand-index-grid">
          <a v-for="b in BRANDS" :key="b.id" :href="`/brands/${b.slug}/`" class="ct-index-chip ct-surface">
            <span class="ct-mono ct-index-code">{{ b.shortCode }}</span>
            <span class="ct-index-name">{{ b.name }}</span>
            <span class="ct-mono ct-index-price">{{ entrySummary(b.id).price }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 11–12：客户端兼容性展柜 + AI 工具与流媒体专题 -->
    <section class="ct-section">
      <div class="ct-container">
        <div class="ct-sec-head">
          <div>
            <span class="ct-code-tag">SECTION 07 · CLIENTS &amp; AI</span>
            <h2 class="ct-sec-title">Clash 客户端兼容性与 AI 工具专题</h2>
            <p class="ct-sec-sub">明确区分图形客户端、命令行核心（Mihomo / sing-box）与路由器插件（OpenClash）。</p>
          </div>
          <a href="/clients/" class="ct-btn ct-btn-secondary ct-btn-sm">进入客户端百科 →</a>
        </div>

        <div class="ct-client-strip">
          <div v-for="c in CLIENTS.slice(0, 6)" :key="c.id" class="ct-client-mini ct-surface">
            <div class="ct-client-mini-head">
              <div class="ct-client-mini-id">
                <img :src="c.logoPath" :alt="`${c.name} 图标`" width="28" height="28" loading="lazy" class="ct-mini-logo" />
                <strong>{{ c.name }}</strong>
              </div>
              <span class="ct-code-tag">{{ c.kindLabel }}</span>
            </div>
            <div class="ct-client-mini-plat ct-mono">{{ c.platforms.join(' / ') }}</div>
            <p class="ct-client-mini-core">{{ c.coreEngine }}</p>
          </div>
        </div>

        <div class="ct-ai-bar ct-surface">
          <div class="ct-ai-bar-left">
            <span class="ct-code-tag ct-code-tag-accent">AI &amp; STREAMING</span>
            <h3>覆盖 {{ AI_TOOLS.map((a) => a.name).join(' · ') }} 分流选型参考</h3>
            <p>拆解 AI 工具地区政策、共享 IP 风控边界与 4K 流媒体流量估算，帮您合理配置规则组。</p>
          </div>
          <div class="ct-ai-bar-actions">
            <a href="/ai/ai-tools-airport-selection/" class="ct-btn ct-btn-primary ct-btn-sm">AI 工具选型标准</a>
            <a href="/ai/streaming-network-requirements/" class="ct-btn ct-btn-secondary ct-btn-sm">流媒体网络要求</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 13–14：编辑精选深度文章 + 故障排查与高频 FAQ -->
    <section class="ct-section ct-section-alt">
      <div class="ct-container">
        <div class="ct-sec-head">
          <div>
            <span class="ct-code-tag">SECTION 08 · EDITORIAL &amp; TROUBLESHOOTING</span>
            <h2 class="ct-sec-title">编辑精选深度文章与订阅故障排查</h2>
            <p class="ct-sec-sub">全站 40 篇原创深度指南与 120 条高频问题台账，按搜索意图系统组织。</p>
          </div>
          <a href="/articles/" class="ct-btn ct-btn-secondary ct-btn-sm">浏览全部 40 篇文章 →</a>
        </div>

        <div class="ct-article-grid">
          <a v-for="art in pillarArticles" :key="art.slug" :href="art.url" class="ct-article-card ct-surface">
            <span class="ct-code-tag ct-mono">GUIDE #{{ String(art.num).padStart(2, '0') }} · {{ art.groupLabel }}</span>
            <h3>{{ art.title }}</h3>
            <p>{{ art.description }}</p>
          </a>
        </div>

        <div class="ct-trouble-faq-grid">
          <div class="ct-surface ct-box-pad">
            <span class="ct-code-tag ct-code-tag-accent">TROUBLESHOOTING</span>
            <h3 class="ct-box-title">常见订阅问题与故障排查</h3>
            <ul class="ct-link-list">
              <li v-for="t in troubleshootArticles" :key="t.slug">
                <a :href="t.url">{{ t.title }}</a>
              </li>
            </ul>
            <a href="/troubleshooting/" class="ct-btn ct-btn-secondary ct-btn-sm">进入排障中心</a>
          </div>

          <div class="ct-surface ct-box-pad">
            <span class="ct-code-tag">FAQ · 120 QUESTIONS</span>
            <h3 class="ct-box-title">高频选购与使用问答</h3>
            <ul class="ct-link-list">
              <li v-for="f in featuredFaqs" :key="f.id">
                <a :href="f.targetUrl">{{ f.question }}</a>
              </li>
            </ul>
            <a href="/faq/" class="ct-btn ct-btn-secondary ct-btn-sm">查看全部 120 条 FAQ</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ct-hero {
  padding: 36px 0 44px;
}

.ct-hero-grid {
  display: grid;
  grid-template-columns: 1.02fr 1.08fr;
  gap: 36px;
  align-items: center;
}

.ct-hero-h1 {
  margin: 14px 0 12px;
  font-size: clamp(2.2rem, 4.3vw, 3.6rem);
  font-weight: 900;
  line-height: 1.12;
  letter-spacing: -0.03em;
  color: var(--ct-ink-primary);
}

.ct-h1-accent {
  color: var(--ct-accent-deep);
}

.ct-hero-sub {
  margin: 0 0 12px;
  font-size: clamp(1.05rem, 1.45vw, 1.24rem);
  font-weight: 700;
  line-height: 1.5;
  color: var(--ct-ink-primary);
}

.ct-hero-desc {
  margin: 0 0 22px;
  font-size: 15.5px;
  line-height: 1.8;
  color: var(--ct-ink-secondary);
}

.ct-hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 24px;
}

.ct-hero-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.ct-metric-box {
  padding: 13px 14px;
  border-radius: 16px;
  background: linear-gradient(165deg, var(--ct-bg-surface) 0%, var(--ct-bg-recessed) 100%);
  border: 1px solid var(--ct-aluminum);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.8),
    0 4px 12px rgba(24, 24, 24, 0.06);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

:global(html.dark) .ct-metric-box {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 6px 16px rgba(0, 0, 0, 0.35);
}

.ct-metric-box strong {
  font-size: 24px;
  font-weight: 900;
  color: var(--ct-ink-primary);
}

.ct-metric-box span {
  font-size: 12px;
  font-weight: 600;
  color: var(--ct-ink-secondary);
}

.ct-client-mini-id {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.ct-mini-logo {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  object-fit: contain;
  background: #ffffff;
  padding: 2px;
  border: 1px solid var(--ct-aluminum-light);
}

.ct-section {
  padding: 52px 0;
}

.ct-section-alt {
  background: var(--ct-bg-recessed);
  border-top: 1px solid var(--ct-aluminum-light);
  border-bottom: 1px solid var(--ct-aluminum-light);
}

.ct-sec-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.ct-sec-title {
  margin: 10px 0 6px;
  font-size: clamp(1.45rem, 2.5vw, 2rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  color: var(--ct-ink-primary);
}

.ct-sec-sub {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--ct-ink-secondary);
  max-width: 740px;
}

/* 快狸编辑首选展台 */
.ct-featured-kuaili {
  padding: 26px;
  border-radius: var(--ct-radius-panel);
  border: 1.5px solid var(--ct-accent);
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 24px;
  margin-bottom: 20px;
}

.ct-kuaili-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.ct-kuaili-title {
  margin: 0 0 10px;
  font-size: 22px;
  font-weight: 900;
  color: var(--ct-ink-primary);
}

.ct-kuaili-desc {
  margin: 0 0 14px;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--ct-ink-secondary);
}

.ct-kuaili-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ct-spec-pill {
  padding: 5px 11px;
  border-radius: 9px;
  background: var(--ct-bg-recessed);
  border: 1px solid var(--ct-aluminum-light);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ct-ink-primary);
}

.ct-kuaili-right {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  padding: 18px;
  border-radius: 20px;
  background: var(--ct-bg-screen);
  color: #f5f3ed;
}

.ct-panel-label {
  font-size: 11.5px;
  color: #b7b6ae;
}

.ct-panel-price {
  font-size: 34px;
  font-weight: 900;
  color: var(--ct-apricot);
  margin: 4px 0;
}

.ct-panel-price span {
  font-size: 15px;
  color: #d7d5cc;
}

.ct-panel-meta {
  font-size: 12.5px;
  color: #c8c6bd;
}

.ct-kuaili-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ct-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* 前六横向规格网格 */
.ct-top6-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.ct-spec-card {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ct-spec-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ct-rank-num {
  font-size: 12px;
  font-weight: 800;
  color: var(--ct-accent-deep);
}

.ct-spec-brand {
  margin: 4px 0 0;
  font-size: 19px;
  font-weight: 900;
}

.ct-spec-brand a {
  text-decoration: none;
  color: var(--ct-ink-primary);
}

.ct-spec-price {
  font-size: 20px;
  font-weight: 900;
  color: var(--ct-accent-deep);
}

.ct-spec-plan {
  font-size: 13px;
  font-weight: 600;
  color: var(--ct-ink-primary);
}

.ct-spec-line {
  margin: 0;
  font-size: 12.5px;
  color: var(--ct-ink-muted);
  line-height: 1.6;
}

.ct-spec-foot {
  margin-top: auto;
  padding-top: 10px;
  display: flex;
  gap: 8px;
}

/* 三周期套餐网格 */
.ct-cycle-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ct-plan-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.ct-plan-card {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ct-plan-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ct-plan-traffic {
  font-size: 13px;
  font-weight: 800;
  color: var(--ct-ink-primary);
}

.ct-plan-name {
  margin: 2px 0 0;
  font-size: 16px;
  font-weight: 800;
}

.ct-plan-price {
  font-size: 24px;
  font-weight: 900;
  color: var(--ct-accent-deep);
}

.ct-plan-price span {
  font-size: 13px;
  color: var(--ct-ink-muted);
}

.ct-plan-cost,
.ct-plan-reset {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--ct-ink-secondary);
}

.ct-plan-actions {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  gap: 8px;
}

.ct-center-action {
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

/* 优惠码 + 场景双栏 */
.ct-dual-layout {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 28px;
}

.ct-mini-coupons {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 16px;
}

.ct-mini-coupon-row {
  padding: 12px 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ct-mini-coupon-row a {
  text-decoration: none;
  color: var(--ct-ink-primary);
}

.ct-mini-note {
  font-size: 12px;
  color: var(--ct-ink-muted);
  margin-top: 2px;
}

.ct-mini-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ct-scenario-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
}

.ct-scenario-card {
  padding: 16px;
  text-decoration: none;
  transition: border-color 0.15s ease, transform 0.12s ease;
}

.ct-scenario-card:hover {
  border-color: var(--ct-accent);
  transform: translateY(-2px);
}

.ct-scenario-card h3 {
  margin: 10px 0 6px;
  font-size: 16px;
  font-weight: 800;
  color: var(--ct-ink-primary);
}

.ct-scenario-card p {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--ct-ink-secondary);
}

/* 30 家品牌索引 */
.ct-brand-index-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
}

.ct-index-chip {
  padding: 11px 12px;
  border-radius: 14px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: border-color 0.15s ease, transform 0.1s ease;
}

.ct-index-chip:hover {
  border-color: var(--ct-accent);
  transform: translateY(-1px);
}

.ct-index-code {
  font-size: 10.5px;
  color: var(--ct-ink-muted);
}

.ct-index-name {
  font-size: 14px;
  font-weight: 800;
  color: var(--ct-ink-primary);
}

.ct-index-price {
  font-size: 12px;
  color: var(--ct-accent-deep);
  font-weight: 700;
}

/* 客户端与 AI */
.ct-client-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 18px;
}

.ct-client-mini {
  padding: 16px;
}

.ct-client-mini-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.ct-client-mini-plat {
  font-size: 12px;
  color: var(--ct-accent-deep);
  font-weight: 700;
}

.ct-client-mini-core {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--ct-ink-secondary);
}

.ct-ai-bar {
  padding: 22px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.ct-ai-bar h3 {
  margin: 8px 0 6px;
  font-size: 18px;
  font-weight: 900;
}

.ct-ai-bar p {
  margin: 0;
  font-size: 13.5px;
  color: var(--ct-ink-secondary);
}

.ct-ai-bar-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* 文章与排障 */
.ct-article-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.ct-article-card {
  padding: 18px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.15s ease, transform 0.12s ease;
}

.ct-article-card:hover {
  border-color: var(--ct-accent);
  transform: translateY(-2px);
}

.ct-article-card h3 {
  margin: 4px 0 0;
  font-size: 16.5px;
  font-weight: 800;
  color: var(--ct-ink-primary);
  line-height: 1.45;
}

.ct-article-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ct-ink-secondary);
}

.ct-trouble-faq-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.ct-box-pad {
  padding: 20px;
}

.ct-box-title {
  margin: 10px 0 12px;
  font-size: 18px;
  font-weight: 900;
}

.ct-link-list {
  list-style: none;
  padding: 0;
  margin: 0 0 16px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.ct-link-list a {
  font-size: 14px;
  color: var(--ct-ink-secondary);
  text-decoration: none;
}

.ct-link-list a:hover {
  color: var(--ct-accent-deep);
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .ct-hero-grid,
  .ct-featured-kuaili,
  .ct-dual-layout {
    grid-template-columns: 1fr;
  }
  .ct-top6-grid,
  .ct-plan-grid,
  .ct-client-strip,
  .ct-article-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ct-brand-index-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .ct-hero {
    padding: 14px 0 28px;
  }
  .ct-hero-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ct-top6-grid,
  .ct-plan-grid,
  .ct-client-strip,
  .ct-article-grid,
  .ct-scenario-list,
  .ct-trouble-faq-grid {
    grid-template-columns: 1fr;
  }
  .ct-brand-index-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ct-featured-kuaili {
    padding: 18px;
  }
}
</style>
