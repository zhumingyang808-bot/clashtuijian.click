<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { useData, useRoute } from 'vitepress';
import AffiliateLink from './AffiliateLink.vue';

interface TocHeading {
  id: string;
  text: string;
  level: number;
}

const { frontmatter } = useData();
const route = useRoute();

const headings = ref<TocHeading[]>([]);
const activeId = ref('');
const readProgress = ref(0);

function collectHeadings() {
  if (typeof document === 'undefined') return;
  const nodes = [...document.querySelectorAll('.ct-doc-article h2[id], .ct-doc-article h3[id]')];
  headings.value = nodes.map((el) => ({
    id: el.id,
    text: (el.textContent || '').replace(/\u200B/g, '').trim(),
    level: el.tagName === 'H2' ? 2 : 3,
  }));
  updateScrollState();
}

function updateScrollState() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const article = document.querySelector('.ct-doc-article') as HTMLElement | null;
  if (article) {
    const rect = article.getBoundingClientRect();
    const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.6);
    const passed = Math.max(0, -rect.top + 100);
    readProgress.value = Math.min(100, Math.max(0, Math.round((passed / total) * 100)));
  } else {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    readProgress.value = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0;
  }

  let current = '';
  for (const h of headings.value) {
    const el = document.getElementById(h.id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= 125) {
      current = h.id;
    }
  }
  activeId.value = current || (headings.value[0]?.id ?? '');
}

watch(
  () => route.path,
  async () => {
    readProgress.value = 0;
    await nextTick();
    setTimeout(collectHeadings, 60);
  },
);

onMounted(() => {
  collectHeadings();
  window.addEventListener('scroll', updateScrollState, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState);
});
</script>

<template>
  <aside class="ct-doc-aside" aria-label="本页目录与快捷入口" data-pagefind-ignore>
    <div class="ct-aside-scroll">
      <!-- 阅读进度 -->
      <div class="ct-aside-panel">
        <div class="ct-progress-meta ct-mono">
          <span>阅读进度</span>
          <span>{{ readProgress }}%</span>
        </div>
        <div class="ct-progress-track">
          <div class="ct-progress-fill" :style="{ width: `${readProgress}%` }"></div>
        </div>
      </div>

      <!-- 本页目录 -->
      <nav v-if="headings.length > 0" class="ct-aside-panel" aria-label="本页目录">
        <div class="ct-aside-title">本页目录</div>
        <ul class="ct-toc-list">
          <li
            v-for="h in headings"
            :key="h.id"
            :class="{ 'is-h3': h.level === 3 }"
          >
            <a
              :href="`#${h.id}`"
              class="ct-toc-link"
              :class="{ 'is-active': activeId === h.id }"
            >
              {{ h.text }}
            </a>
          </li>
        </ul>
      </nav>

      <!-- 快捷入口 -->
      <div class="ct-aside-panel">
        <div class="ct-aside-title">快捷入口</div>
        <div class="ct-quick-links">
          <a href="/ranking/" class="ct-quick-link">Clash 机场排行榜 (30家)</a>
          <a href="/compare/" class="ct-quick-link">多品牌横向比较器</a>
          <a href="/coupons/" class="ct-quick-link">机场优惠码查询中心</a>
          <a href="/clients/" class="ct-quick-link">12 款客户端兼容手册</a>
        </div>

        <div v-if="frontmatter.showAsidePick" class="ct-aside-pick">
          <div class="ct-aside-pick-head">
            <span class="ct-aside-pick-badge">编辑首选</span>
            <strong>快狸</strong>
          </div>
          <div class="ct-aside-pick-meta ct-mono">¥17.60/月 · 150GB · kl888</div>
          <AffiliateLink brand-id="kuaili" label="前往快狸官网" size="sm" />
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.ct-doc-aside {
  position: sticky;
  top: calc(var(--vp-nav-height) + 18px);
  align-self: start;
  min-width: 0;
}

.ct-aside-scroll {
  max-height: calc(100dvh - var(--vp-nav-height) - 36px);
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-right: 4px;
  scrollbar-width: thin;
  scrollbar-color: rgba(110, 108, 100, 0.42) transparent;
}

.ct-aside-scroll::-webkit-scrollbar {
  width: 5px;
}

.ct-aside-scroll::-webkit-scrollbar-thumb {
  background: rgba(110, 108, 100, 0.36);
  border-radius: 99px;
}

.ct-aside-panel {
  padding: 13px 14px;
  border-radius: 16px;
  background: var(--ct-bg-surface);
  border: 1px solid var(--ct-aluminum-light);
}

.ct-progress-meta {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--ct-ink-muted);
  margin-bottom: 6px;
}

.ct-progress-track {
  height: 5px;
  border-radius: 99px;
  background: var(--ct-bg-recessed);
  overflow: hidden;
}

.ct-progress-fill {
  height: 100%;
  background: var(--ct-accent);
  transition: width 0.12s linear;
}

.ct-aside-title {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--ct-ink-primary);
  margin-bottom: 8px;
}

.ct-toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ct-toc-list li.is-h3 {
  padding-left: 12px;
}

.ct-toc-link {
  display: block;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--ct-ink-secondary);
  text-decoration: none;
  padding: 3px 6px;
  border-radius: 7px;
  transition: color 0.14s ease, background-color 0.14s ease;
}

.ct-toc-link:hover {
  color: var(--ct-ink-primary);
  background: var(--ct-bg-recessed);
}

.ct-toc-link.is-active {
  color: var(--ct-accent-deep);
  background: var(--ct-accent-soft);
  font-weight: 700;
}

.ct-quick-links {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ct-quick-link {
  font-size: 13px;
  font-weight: 600;
  color: var(--ct-ink-secondary);
  text-decoration: none;
}

.ct-quick-link:hover {
  color: var(--ct-accent-deep);
  text-decoration: underline;
}

.ct-aside-pick {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--ct-aluminum-light);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ct-aside-pick-head {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 14px;
  color: var(--ct-ink-primary);
}

.ct-aside-pick-badge {
  font-size: 11px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--ct-accent-soft);
  color: var(--ct-accent-deep);
}

.ct-aside-pick-meta {
  font-size: 12px;
  color: var(--ct-accent-deep);
  font-weight: 700;
}

@media (max-width: 1279px) {
  .ct-doc-aside {
    display: none;
  }
}
</style>
