<script setup lang="ts">
import { AI_TOOLS } from '@data/clients';
</script>

<template>
  <section class="ct-ai-cabinet" aria-label="AI 工具真实品牌展柜">
    <div class="ct-ai-head">
      <span class="ct-code-tag ct-code-tag-accent">主流 AI 平台 · 真实品牌展柜</span>
      <h2 class="ct-ai-title">AI 工具网络适配与分流展柜（7 款）</h2>
    </div>

    <div class="ct-ai-grid">
      <article v-for="ai in AI_TOOLS" :key="ai.id" class="ct-ai-card">
        <div class="ct-ai-top">
          <div class="ct-ai-logo-well" :class="{ 'is-mono-well': ai.monochrome }">
            <img
              :src="ai.logoPath"
              :alt="`${ai.name} 官方标识`"
              width="34"
              height="34"
              loading="lazy"
              class="ct-ai-logo"
            />
          </div>
          <div>
            <h3 class="ct-ai-name">{{ ai.name }}</h3>
            <div class="ct-ai-dev ct-mono">{{ ai.developer }}</div>
          </div>
        </div>

        <div class="ct-ai-use"><strong>主要用途：</strong>{{ ai.primaryUse }}</div>
        <p class="ct-ai-note">{{ ai.networkNotes }}</p>
        <div class="ct-ai-region ct-mono">建议地区：{{ ai.regionHint }}</div>

        <div class="ct-ai-actions">
          <a :href="ai.officialUrl" target="_blank" rel="noopener noreferrer" class="ct-btn ct-btn-secondary ct-btn-sm">
            官方入口
          </a>
          <a :href="ai.articleUrl" class="ct-btn ct-btn-primary ct-btn-sm">相关指南</a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.ct-ai-cabinet {
  margin: 34px 0 28px;
}

.ct-ai-title {
  margin: 10px 0 18px !important;
  padding: 0 !important;
  border: none !important;
  font-size: 22px !important;
  font-weight: 900 !important;
}

.ct-ai-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
}

.ct-ai-card {
  padding: 18px;
  border-radius: 22px;
  background: linear-gradient(165deg, var(--ct-bg-surface) 0%, var(--ct-bg-recessed) 100%);
  border: 1px solid var(--ct-aluminum);
  box-shadow: var(--ct-shadow-soft);
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.ct-ai-card:hover {
  border-color: var(--ct-accent);
  transform: translateY(-2px);
}

.ct-ai-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ct-ai-logo-well {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid var(--ct-aluminum);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.06);
}

.ct-ai-logo {
  width: 34px;
  height: 34px;
  object-fit: contain;
  display: block;
}

.ct-ai-name {
  margin: 0 !important;
  font-size: 17px !important;
  font-weight: 900 !important;
  color: var(--ct-ink-primary) !important;
}

.ct-ai-dev {
  font-size: 11.5px;
  color: var(--ct-ink-muted);
}

.ct-ai-use {
  font-size: 13px;
  line-height: 1.6;
  color: var(--ct-ink-primary);
}

.ct-ai-note {
  margin: 0 !important;
  font-size: 13px !important;
  line-height: 1.65 !important;
  color: var(--ct-ink-secondary) !important;
}

.ct-ai-region {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ct-accent-deep);
}

.ct-ai-actions {
  margin-top: auto;
  padding-top: 6px;
  display: flex;
  gap: 8px;
}
</style>
