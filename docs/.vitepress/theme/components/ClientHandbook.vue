<script setup lang="ts">
import { ref, computed } from 'vue';
import { CLIENTS } from '@data/clients';
import AiToolsShowcase from './AiToolsShowcase.vue';

type PlatformFilter = '全部' | 'Windows' | 'macOS' | 'Android' | 'iOS' | 'OpenWrt';

const platforms: PlatformFilter[] = ['全部', 'Windows', 'macOS', 'Android', 'iOS', 'OpenWrt'];
const selectedPlatform = ref<PlatformFilter>('全部');

const filteredClients = computed(() => {
  if (selectedPlatform.value === '全部') return CLIENTS;
  return CLIENTS.filter((c) => c.platforms.includes(selectedPlatform.value as never));
});
</script>

<template>
  <div class="ct-client-handbook">
    <div class="ct-filter-bar" role="tablist" aria-label="按操作系统筛选客户端">
      <button
        v-for="p in platforms"
        :key="p"
        type="button"
        role="tab"
        :aria-selected="selectedPlatform === p"
        class="ct-btn ct-btn-sm"
        :class="selectedPlatform === p ? 'ct-btn-primary' : 'ct-btn-secondary'"
        @click="selectedPlatform = p"
      >
        {{ p }}
      </button>
    </div>

    <div class="ct-showcase-grid">
      <article v-for="c in filteredClients" :key="c.id" class="ct-cabinet-card">
        <div class="ct-cabinet-plinth">
          <div class="ct-logo-well">
            <img
              :src="c.logoPath"
              :alt="`${c.name} 官方图标`"
              width="44"
              height="44"
              loading="lazy"
              class="ct-logo-img"
            />
          </div>
          <div class="ct-cabinet-title-wrap">
            <span class="ct-kind-pill" :class="`is-${c.kind}`">{{ c.kindLabel }}</span>
            <h3 class="ct-cabinet-name">{{ c.name }}</h3>
            <div class="ct-cabinet-dev">{{ c.developer }}</div>
          </div>
        </div>

        <p class="ct-cabinet-desc">{{ c.summary }}</p>

        <div class="ct-plat-row">
          <span v-for="plat in c.platforms" :key="plat" class="ct-plat-chip ct-mono">{{ plat }}</span>
        </div>

        <dl class="ct-spec-dl">
          <div>
            <dt>核心架构</dt>
            <dd>{{ c.coreEngine }}</dd>
          </div>
          <div>
            <dt>配置格式</dt>
            <dd>{{ c.configFormat }}</dd>
          </div>
          <div>
            <dt>维护状态</dt>
            <dd>{{ c.maintenanceStatus }} · {{ c.licenseOrPrice }}</dd>
          </div>
        </dl>

        <div class="ct-cabinet-actions">
          <a :href="c.officialUrl" target="_blank" rel="noopener noreferrer" class="ct-btn ct-btn-primary ct-btn-sm">
            官方入口
          </a>
          <a :href="c.tutorialUrl" class="ct-btn ct-btn-secondary ct-btn-sm">使用教程</a>
          <a :href="c.faqUrl" class="ct-btn ct-btn-secondary ct-btn-sm">常见问题</a>
        </div>
      </article>
    </div>

    <AiToolsShowcase />
  </div>
</template>

<style scoped>
.ct-client-handbook {
  margin: 20px 0 36px;
}

.ct-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.ct-showcase-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 18px;
}

.ct-cabinet-card {
  position: relative;
  padding: 20px;
  border-radius: 24px;
  background: linear-gradient(165deg, var(--ct-bg-surface) 0%, var(--ct-bg-recessed) 100%);
  border: 1px solid var(--ct-aluminum);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.7),
    var(--ct-shadow-soft);
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

:global(html.dark) .ct-cabinet-card {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    var(--ct-shadow-soft);
}

.ct-cabinet-card:hover {
  border-color: var(--ct-accent);
  transform: translateY(-2px);
}

.ct-cabinet-plinth {
  display: flex;
  align-items: center;
  gap: 14px;
}

.ct-logo-well {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  padding: 8px;
  background: #ffffff;
  border: 1px solid var(--ct-aluminum);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.06), 0 3px 8px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ct-logo-img {
  width: 44px;
  height: 44px;
  object-fit: contain;
  border-radius: 10px;
  display: block;
}

.ct-cabinet-title-wrap {
  min-width: 0;
}

.ct-kind-pill {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ct-bg-surface);
  border: 1px solid var(--ct-aluminum-light);
  color: var(--ct-ink-secondary);
}

.ct-kind-pill.is-core {
  background: var(--ct-bg-screen);
  border-color: #3a3d36;
  color: var(--ct-apricot);
}

.ct-kind-pill.is-router {
  background: var(--ct-accent-soft);
  border-color: rgba(255, 87, 34, 0.35);
  color: var(--ct-accent-deep);
}

.ct-cabinet-name {
  margin: 4px 0 2px !important;
  font-size: 18px !important;
  font-weight: 900 !important;
  color: var(--ct-ink-primary) !important;
}

.ct-cabinet-dev {
  font-size: 12px;
  color: var(--ct-ink-muted);
}

.ct-cabinet-desc {
  margin: 0 !important;
  font-size: 13.5px !important;
  line-height: 1.68 !important;
  color: var(--ct-ink-secondary) !important;
}

.ct-plat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ct-plat-chip {
  padding: 2px 8px;
  border-radius: 7px;
  background: var(--ct-bg-surface);
  border: 1px solid var(--ct-aluminum-light);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ct-ink-primary);
}

.ct-spec-dl {
  margin: 0;
  padding: 10px 12px;
  border-radius: 14px;
  background: var(--ct-bg-surface);
  border: 1px solid var(--ct-aluminum-light);
  display: grid;
  gap: 6px;
}

.ct-spec-dl > div {
  display: grid;
  grid-template-columns: 68px 1fr;
  gap: 8px;
  font-size: 12.5px;
}

.ct-spec-dl dt {
  color: var(--ct-ink-muted);
  font-weight: 700;
}

.ct-spec-dl dd {
  margin: 0;
  color: var(--ct-ink-primary);
}

.ct-cabinet-actions {
  margin-top: auto;
  padding-top: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
