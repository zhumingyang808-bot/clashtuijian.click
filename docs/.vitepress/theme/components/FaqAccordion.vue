<script setup lang="ts">
import { ref, computed } from 'vue';
import { FAQ_120 } from '@data/faq120';

const categories = [
  '全部',
  '选购决策',
  '计费与优惠',
  '订阅与协议',
  '客户端与设备',
  '线路与稳定',
  'AI与流媒体',
  '故障排查',
  '安全与合规',
] as const;

const activeCategory = ref<(typeof categories)[number]>('全部');
const keyword = ref('');

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  return FAQ_120.filter((item) => {
    if (activeCategory.value !== '全部' && item.category !== activeCategory.value) return false;
    if (!q) return true;
    return item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
  });
});
</script>

<template>
  <div class="ct-faq-wrap">
    <div class="ct-faq-controls ct-surface">
      <input
        v-model="keyword"
        type="search"
        class="ct-faq-input"
        placeholder="搜索 120 条高频问题（如：优惠码、403、TUN、ChatGPT、不限时）…"
        aria-label="搜索常见问题"
      />
      <div class="ct-faq-cats" role="tablist" aria-label="按分类筛选问题">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat"
          class="ct-btn ct-btn-sm"
          :class="activeCategory === cat ? 'ct-btn-primary' : 'ct-btn-secondary'"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
      <div class="ct-mono ct-faq-count">当前匹配 {{ filtered.length }} / {{ FAQ_120.length }} 条</div>
    </div>

    <div class="ct-faq-list">
      <details v-for="item in filtered" :key="item.id" class="ct-faq-item ct-surface">
        <summary class="ct-faq-summary">
          <span class="ct-code-tag ct-mono">Q{{ String(item.id).padStart(3, '0') }} · {{ item.category }}</span>
          <span class="ct-faq-q">{{ item.question }}</span>
        </summary>
        <div class="ct-faq-body">
          <p>{{ item.answer }}</p>
          <a :href="item.targetUrl" class="ct-faq-link">查看关联深度指南 →</a>
        </div>
      </details>
    </div>
  </div>
</template>

<style scoped>
.ct-faq-controls {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 18px 0 20px;
}

.ct-faq-input {
  width: 100%;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid var(--ct-aluminum);
  background: var(--ct-bg-canvas);
  color: var(--ct-ink-primary);
  font-size: 14px;
}

.ct-faq-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ct-faq-count {
  font-size: 12px;
  color: var(--ct-ink-muted);
}

.ct-faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ct-faq-item {
  padding: 0;
  overflow: hidden;
}

.ct-faq-summary {
  padding: 14px 16px;
  cursor: pointer;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.ct-faq-q {
  font-size: 15px;
  font-weight: 800;
  color: var(--ct-ink-primary);
}

.ct-faq-body {
  padding: 0 16px 16px;
  border-top: 1px solid var(--ct-aluminum-light);
}

.ct-faq-body p {
  margin: 12px 0 8px !important;
  font-size: 14px !important;
  line-height: 1.75 !important;
}

.ct-faq-link {
  font-size: 13px;
  font-weight: 700;
  color: var(--ct-accent-deep);
}
</style>
