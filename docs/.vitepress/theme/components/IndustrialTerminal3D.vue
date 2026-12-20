<script setup lang="ts">
import { ref, computed } from 'vue';
import { PLANS } from '@data/plans';
import { BRAND_MAP } from '@data/brands';
import { formatYuan } from '@lib/pricing';
import AffiliateLink from './AffiliateLink.vue';
import CouponCopyButton from './CouponCopyButton.vue';

type ModeKey = 'monthly' | 'yearly' | 'onetime';

const modes: Array<{ key: ModeKey; label: string; dialDeg: number; planId: string; unitLabel: string }> = [
  { key: 'monthly', label: '月付', dialDeg: -45, planId: 'kuaili-xiaoli', unitLabel: '/月' },
  { key: 'yearly', label: '年付', dialDeg: 0, planId: 'kuaili-senli', unitLabel: '/年' },
  { key: 'onetime', label: '一次性', dialDeg: 45, planId: 'kuaili-liwang-100', unitLabel: '/一次性' },
];

const activeMode = ref<ModeKey>('monthly');
const tiltX = ref(5);
const tiltY = ref(-7);

const kuaili = BRAND_MAP.kuaili;

const currentSpec = computed(() => {
  const mode = modes.find((m) => m.key === activeMode.value) ?? modes[0];
  const plan = PLANS.find((p) => p.id === mode.planId) ?? PLANS[0];
  const activePrice = plan.discountedPrice ?? plan.originalPrice;
  const isDiscounted = typeof plan.discountedPrice === 'number';
  const priceText =
    mode.key === 'monthly'
      ? `¥${activePrice.toFixed(2)}/月`
      : mode.key === 'yearly'
        ? `${formatYuan(activePrice)}/年`
        : `${formatYuan(activePrice)}/一次性`;
  const trafficText =
    mode.key === 'yearly'
      ? `每30天 ${plan.trafficGb}GB`
      : `${plan.trafficGb}GB`;
  return {
    mode,
    plan,
    priceText,
    originalText: isDiscounted ? `原价 ${formatYuan(plan.originalPrice)}${mode.unitLabel}` : '固定买断价',
    trafficText,
    couponText: mode.key === 'onetime' ? '结算页核验适用' : '优惠码 kl888',
  };
});

function selectMode(key: ModeKey) {
  activeMode.value = key;
}

function cycleMode(dir: 1 | -1) {
  const idx = modes.findIndex((m) => m.key === activeMode.value);
  const next = (idx + dir + modes.length) % modes.length;
  activeMode.value = modes[next].key;
}

function onPointerMove(e: MouseEvent) {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  const el = e.currentTarget as HTMLElement;
  const rect = el.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height - 0.5;
  tiltY.value = -7 + nx * 10;
  tiltX.value = 5 - ny * 8;
}

function onPointerLeave() {
  tiltX.value = 5;
  tiltY.value = -7;
}
</script>

<template>
  <div
    class="ct-terminal-stage"
    @mousemove="onPointerMove"
    @mouseleave="onPointerLeave"
  >
    <div
      class="ct-chassis"
      :style="{ transform: `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)` }"
      role="region"
      aria-label="Clash推荐官 3D 工业网络套餐终端"
    >
      <!-- 顶部磨砂铝铭牌、散热槽与角部螺丝 -->
      <div class="ct-chassis-top">
        <span class="ct-screw" aria-hidden="true"></span>
        <div class="ct-brand-plate">
          <span class="ct-status-led" aria-hidden="true"></span>
          <span><span class="ct-mono">CT-01</span> · 订阅控制台</span>
        </div>
        <div class="ct-vents" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <span class="ct-screw" aria-hidden="true"></span>
      </div>

      <!-- 嵌入式深色 OLED 玻璃显示屏 -->
      <div class="ct-oled-bezel">
        <div class="ct-oled-screen">
          <div class="ct-oled-glare" aria-hidden="true"></div>
          <div class="ct-oled-row-top">
            <span class="ct-oled-chip">编辑首选 · #01</span>
            <span class="ct-oled-mode">{{ currentSpec.mode.label }}模式</span>
          </div>

          <div class="ct-oled-main">
            <div class="ct-oled-brand">
              <span class="ct-oled-brand-name">{{ kuaili.name }}</span>
              <span class="ct-oled-plan-name">{{ currentSpec.plan.name }}</span>
            </div>
            <div class="ct-oled-price-block">
              <div class="ct-oled-price ct-mono">{{ currentSpec.priceText }}</div>
              <div class="ct-oled-orig ct-mono" :class="{ 'is-strike': currentSpec.originalText.startsWith('原价') }">
                {{ currentSpec.originalText }}
              </div>
            </div>
          </div>

          <div class="ct-oled-specs">
            <div class="ct-oled-spec-cell">
              <span class="ct-oled-spec-label">流量额度</span>
              <strong class="ct-oled-spec-val ct-mono ct-oled-traffic">{{ currentSpec.trafficText }}</strong>
            </div>
            <div class="ct-oled-spec-cell">
              <span class="ct-oled-spec-label">线路架构</span>
              <strong class="ct-oled-spec-val">{{ currentSpec.plan.lineType }}</strong>
            </div>
            <div class="ct-oled-spec-cell">
              <span class="ct-oled-spec-label">专属折扣</span>
              <strong class="ct-oled-spec-val ct-mono ct-oled-highlight">{{ currentSpec.couponText }}</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- 实体控制面板：左侧三枚机械周期按键 + 右侧铝合金旋钮 -->
      <div class="ct-control-deck">
        <div class="ct-key-bank" role="tablist" aria-label="切换套餐周期">
          <button
            v-for="m in modes"
            :key="m.key"
            type="button"
            role="tab"
            :aria-selected="activeMode === m.key"
            class="ct-mech-key"
            :class="{ 'is-active': activeMode === m.key }"
            @click="selectMode(m.key)"
            @keydown.left.prevent="cycleMode(-1)"
            @keydown.right.prevent="cycleMode(1)"
          >
            <span class="ct-key-led" aria-hidden="true"></span>
            <span class="ct-key-label">{{ m.label }}</span>
          </button>
        </div>

        <button
          type="button"
          class="ct-rotary-wrap"
          aria-label="旋转铝合金旋钮切换月付、年付、一次性套餐"
          @click="cycleMode(1)"
          @keydown.left.prevent="cycleMode(-1)"
          @keydown.right.prevent="cycleMode(1)"
        >
          <span class="ct-rotary-ring">
            <span
              class="ct-rotary-knob"
              :style="{ transform: `rotate(${currentSpec.mode.dialDeg}deg)` }"
            >
              <span class="ct-rotary-notch"></span>
            </span>
          </span>
          <span class="ct-rotary-caption">套餐切换</span>
        </button>
      </div>

      <!-- 终端底部真实转化操作条 -->
      <div class="ct-chassis-footer">
        <span class="ct-screw" aria-hidden="true"></span>
        <div class="ct-terminal-actions">
          <CouponCopyButton code="kl888" label="复制 kl888" />
          <a href="/brands/kuaili/" class="ct-btn ct-btn-secondary ct-btn-sm">查看评测</a>
          <AffiliateLink brand-id="kuaili" label="前往官网" size="sm" />
        </div>
        <span class="ct-screw" aria-hidden="true"></span>
      </div>
    </div>

    <!-- 摄影棚柔和接触阴影 -->
    <div class="ct-studio-shadow" aria-hidden="true"></div>
  </div>
</template>

<style scoped>
.ct-terminal-stage {
  position: relative;
  padding: 12px 10px 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.ct-chassis {
  position: relative;
  width: 100%;
  max-width: 560px;
  border-radius: var(--ct-radius-chassis);
  padding: 20px 22px 18px;
  background: linear-gradient(155deg, #ffffff 0%, #f1efe8 56%, #e3e0d6 100%);
  border: 1.5px solid #c9c9c5;
  box-shadow:
    inset 0 2px 2px rgba(255, 255, 255, 0.95),
    inset -3px -4px 8px rgba(24, 24, 24, 0.08),
    6px 10px 0 #d5d2c8,
    7px 11px 0 #b8b5ab,
    var(--ct-shadow-chassis);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.ct-chassis:hover,
.ct-chassis:focus-within {
  transform: perspective(1200px) rotateX(0deg) rotateY(0deg) !important;
}

:global(html.dark) .ct-chassis {
  background: linear-gradient(155deg, #2b2e29 0%, #1e201d 60%, #161815 100%);
  border-color: #464942;
  box-shadow:
    inset 0 1px 2px rgba(255, 255, 255, 0.12),
    inset -3px -4px 10px rgba(0, 0, 0, 0.45),
    6px 10px 0 #10120f,
    7px 11px 0 #090a08,
    var(--ct-shadow-chassis);
}

.ct-chassis-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.ct-screw {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #f5f3ed, #a9a8a2);
  border: 1px solid #8f8e88;
  box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.25);
  position: relative;
  flex-shrink: 0;
}

.ct-screw::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 2px;
  right: 2px;
  height: 1.2px;
  background: rgba(24, 24, 24, 0.45);
  transform: translateY(-50%) rotate(-32deg);
}

.ct-brand-plate {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  color: var(--ct-ink-muted);
  letter-spacing: 0.06em;
}

.ct-status-led {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ct-accent);
  box-shadow: 0 0 8px rgba(255, 87, 34, 0.7);
}

.ct-vents {
  display: flex;
  gap: 4px;
}

.ct-vents span {
  width: 3px;
  height: 12px;
  border-radius: 2px;
  background: rgba(24, 24, 24, 0.2);
  box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.35);
}

:global(html.dark) .ct-vents span {
  background: rgba(0, 0, 0, 0.65);
}

/* 嵌入式深色 OLED 屏幕 */
.ct-oled-bezel {
  padding: 8px;
  border-radius: 22px;
  background: linear-gradient(180deg, #cbc8be 0%, #f5f3ed 100%);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.16);
}

:global(html.dark) .ct-oled-bezel {
  background: linear-gradient(180deg, #10120f 0%, #2a2d27 100%);
}

.ct-oled-screen {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  padding: 18px 18px 16px;
  background:
    radial-gradient(circle at 86% 14%, rgba(255, 212, 119, 0.12), transparent 52%),
    var(--ct-bg-screen);
  color: #ffffff;
  border: 1px solid #3c4037;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.45);
}

.ct-oled-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(125deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 34%, transparent 35%);
}

.ct-oled-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  color: #d0cfc7;
  margin-bottom: 12px;
}

.ct-oled-chip {
  padding: 2px 9px;
  border-radius: 6px;
  background: rgba(255, 87, 34, 0.28);
  color: #ffab8e;
  font-weight: 800;
}

.ct-oled-main {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.ct-oled-brand {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ct-oled-brand-name {
  font-size: 27px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: -0.02em;
}

.ct-oled-plan-name {
  font-size: 13.5px;
  color: #e4e2da;
  font-weight: 600;
}

.ct-oled-price-block {
  text-align: right;
}

.ct-oled-price {
  font-size: 27px;
  font-weight: 900;
  color: var(--ct-apricot);
  line-height: 1.1;
}

.ct-oled-orig {
  font-size: 11.5px;
  color: #bab9b1;
  margin-top: 4px;
}

.ct-oled-orig.is-strike {
  text-decoration: line-through;
}

.ct-oled-specs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 14px;
}

.ct-oled-spec-cell {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ct-oled-spec-label {
  font-size: 11px;
  color: #b7b6ae;
}

.ct-oled-spec-val {
  font-size: 13px;
  color: #ffffff;
  font-weight: 700;
}

.ct-oled-traffic {
  font-size: 15px;
  color: #ffffff;
}

.ct-oled-highlight {
  color: #ffab8e;
  letter-spacing: 0.04em;
  font-feature-settings: 'zero' 1, 'ss01' 1;
}

/* 机械按键与铝合金旋钮 */
.ct-control-deck {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 18px;
  background: var(--ct-bg-recessed);
  border: 1px solid var(--ct-aluminum);
}

.ct-key-bank {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  flex: 1;
}

.ct-mech-key {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 54px;
  padding: 8px 6px;
  border-radius: 12px;
  border: 1px solid var(--ct-aluminum);
  background: var(--ct-bg-surface);
  color: var(--ct-ink-primary);
  font-size: 13.5px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: var(--ct-shadow-key-neutral);
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease;
}

.ct-mech-key:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 var(--ct-aluminum);
}

.ct-mech-key.is-active {
  background: linear-gradient(180deg, #ff6d3f 0%, #ff5722 100%);
  color: #ffffff;
  border-color: #c33d12;
  box-shadow: var(--ct-shadow-key);
}

.ct-key-led {
  width: 14px;
  height: 4px;
  border-radius: 99px;
  background: var(--ct-aluminum);
}

.ct-mech-key.is-active .ct-key-led {
  background: var(--ct-apricot);
  box-shadow: 0 0 8px rgba(255, 212, 119, 0.85);
}

.ct-rotary-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  background: transparent;
  border: none;
  padding: 2px;
  cursor: pointer;
  flex-shrink: 0;
}

.ct-rotary-ring {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  padding: 5px;
  background: linear-gradient(145deg, #c7c5bd, #f5f3ed);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}

:global(html.dark) .ct-rotary-ring {
  background: linear-gradient(145deg, #121311, #343731);
}

.ct-rotary-knob {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 30%, #ffffff 0%, #d4d3ce 55%, #a8a7a1 100%);
  border: 1.5px solid #96958f;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.25);
  position: relative;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

:global(html.dark) .ct-rotary-knob {
  background: radial-gradient(circle at 32% 30%, #5c5f58 0%, #343731 60%, #1d1f1c 100%);
  border-color: #5a5d56;
}

.ct-rotary-notch {
  position: absolute;
  top: 6px;
  left: 50%;
  width: 3px;
  height: 11px;
  border-radius: 2px;
  background: var(--ct-accent);
  transform: translateX(-50%);
}

.ct-rotary-caption {
  font-size: 9.5px;
  color: var(--ct-ink-muted);
  font-weight: 700;
}

.ct-chassis-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 14px;
}

.ct-terminal-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.ct-studio-shadow {
  width: 86%;
  height: 24px;
  margin-top: 14px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(24, 24, 24, 0.2) 0%, transparent 72%);
}

@media (max-width: 640px) {
  .ct-chassis {
    transform: none !important;
    padding: 16px 14px;
    border-radius: 26px;
    box-shadow: 3px 5px 0 #d5d2c8, var(--ct-shadow-soft);
  }
  .ct-oled-brand-name,
  .ct-oled-price {
    font-size: 20px;
  }
  .ct-oled-specs {
    grid-template-columns: 1fr 1fr;
  }
  .ct-control-deck {
    flex-direction: column;
    align-items: stretch;
  }
  .ct-rotary-wrap {
    display: none;
  }
}
</style>
