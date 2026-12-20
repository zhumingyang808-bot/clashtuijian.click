<script setup lang="ts">
import { computed } from 'vue';
import { ARTICLES, ArticleGroup } from '@data/articles';

const props = withDefaults(
  defineProps<{
    section?: string;
    group?: ArticleGroup;
  }>(),
  {},
);

const items = computed(() => {
  return ARTICLES.filter((a) => {
    if (props.section && a.section !== props.section) return false;
    if (props.group && a.group !== props.group) return false;
    return true;
  });
});
</script>

<template>
  <div class="ct-art-list">
    <a v-for="a in items" :key="a.slug" :href="a.url" class="ct-art-card ct-surface">
      <div class="ct-art-head">
        <span class="ct-code-tag ct-mono">#{{ String(a.num).padStart(2, '0') }} · {{ a.groupLabel }}</span>
        <span class="ct-mono ct-art-date">{{ a.updatedDate }}</span>
      </div>
      <h3>{{ a.title }}</h3>
      <p>{{ a.description }}</p>
    </a>
  </div>
</template>

<style scoped>
.ct-art-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 14px;
  margin: 18px 0 28px;
}

.ct-art-card {
  padding: 18px;
  text-decoration: none !important;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.15s ease, transform 0.12s ease;
}

.ct-art-card:hover {
  border-color: var(--ct-accent);
  transform: translateY(-2px);
}

.ct-art-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ct-art-date {
  font-size: 11.5px;
  color: var(--ct-ink-muted);
}

.ct-art-card h3 {
  margin: 2px 0 0 !important;
  font-size: 16.5px !important;
  font-weight: 800 !important;
  line-height: 1.45 !important;
  color: var(--ct-ink-primary) !important;
}

.ct-art-card p {
  margin: 0 !important;
  font-size: 13.5px !important;
  line-height: 1.65 !important;
  color: var(--ct-ink-secondary) !important;
}
</style>
