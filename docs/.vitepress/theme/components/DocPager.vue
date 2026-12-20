<script setup lang="ts">
import { computed } from 'vue';
import { useData, useRoute } from 'vitepress';

interface LinkItem {
  text: string;
  link: string;
}

const { theme } = useData();
const route = useRoute();

const flatLinks = computed<LinkItem[]>(() => {
  const sidebar = theme.value.sidebar;
  if (!sidebar || Array.isArray(sidebar)) return [];
  const path = route.path;
  const keys = Object.keys(sidebar).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (path.startsWith(key)) {
      const groups = sidebar[key] as Array<{ items: LinkItem[] }>;
      return groups.flatMap((g) => g.items || []);
    }
  }
  return [];
});

const pager = computed(() => {
  const current = route.path.replace(/index\.html$/, '');
  const idx = flatLinks.value.findIndex((item) => {
    const t = item.link.replace(/index\.html$/, '');
    return current === t || current + '/' === t || current === t + '/';
  });
  if (idx < 0) return { prev: null, next: null };
  return {
    prev: idx > 0 ? flatLinks.value[idx - 1] : null,
    next: idx < flatLinks.value.length - 1 ? flatLinks.value[idx + 1] : null,
  };
});
</script>

<template>
  <nav
    v-if="pager.prev || pager.next"
    class="ct-doc-pager"
    aria-label="上下篇导航"
    data-pagefind-ignore
  >
    <a v-if="pager.prev" :href="pager.prev.link" class="ct-pager-card">
      <span class="ct-pager-label">上一篇</span>
      <span class="ct-pager-title">{{ pager.prev.text }}</span>
    </a>
    <div v-else></div>

    <a v-if="pager.next" :href="pager.next.link" class="ct-pager-card ct-pager-next">
      <span class="ct-pager-label">下一篇</span>
      <span class="ct-pager-title">{{ pager.next.text }}</span>
    </a>
  </nav>
</template>

<style scoped>
.ct-doc-pager {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--ct-aluminum-light);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.ct-pager-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 16px;
  background: var(--ct-bg-surface);
  border: 1px solid var(--ct-aluminum);
  text-decoration: none;
  transition: border-color 0.15s ease;
}

.ct-pager-card:hover {
  border-color: var(--ct-accent);
}

.ct-pager-next {
  text-align: right;
}

.ct-pager-label {
  font-size: 12px;
  color: var(--ct-ink-muted);
}

.ct-pager-title {
  font-size: 14px;
  font-weight: 800;
  color: var(--ct-accent-deep);
}

@media (max-width: 640px) {
  .ct-doc-pager {
    grid-template-columns: 1fr;
  }
  .ct-pager-next {
    text-align: left;
  }
}
</style>
