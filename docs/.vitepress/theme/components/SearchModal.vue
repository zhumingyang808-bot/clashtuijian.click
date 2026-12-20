<script setup lang="ts">
import { ref, watch, nextTick, onBeforeUnmount } from 'vue';

interface SearchResultItem {
  url: string;
  title: string;
  excerpt: string;
}

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: 'close'): void }>();

const query = ref('');
const loading = ref(false);
const totalHits = ref(0);
const results = ref<SearchResultItem[]>([]);
const activeIndex = ref(0);
const unavailable = ref(false);
const inputRef = ref<HTMLInputElement | null>(null);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pagefindInstance: any = null;
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

const quickTerms = [
  '快狸',
  '极连云',
  '光年梯',
  'Clash机场推荐',
  '机场优惠码',
  'Clash Verge Rev',
  'IEPL',
  '节点超时',
];

async function ensurePagefind() {
  if (pagefindInstance) return pagefindInstance;
  try {
    const pfUrl = '/pagefind/pagefind.js';
    const mod = await import(/* @vite-ignore */ pfUrl);
    if (mod && typeof mod.init === 'function') {
      await mod.init();
    }
    pagefindInstance = mod;
    unavailable.value = false;
    return mod;
  } catch {
    unavailable.value = true;
    return null;
  }
}

async function runSearch(term: string) {
  const q = term.trim();
  if (!q) {
    results.value = [];
    totalHits.value = 0;
    activeIndex.value = 0;
    return;
  }
  loading.value = true;
  const pf = await ensurePagefind();
  if (!pf) {
    loading.value = false;
    return;
  }
  try {
    const res = await pf.search(q);
    totalHits.value = res.results.length;
    const topSlice = res.results.slice(0, 12);
    const loaded = await Promise.all(topSlice.map((r: { data: () => Promise<unknown> }) => r.data()));
    results.value = loaded.map((item: { url: string; meta?: { title?: string }; excerpt?: string }) => ({
      url: item.url,
      title: item.meta?.title || item.url,
      excerpt: item.excerpt || '',
    }));
    activeIndex.value = 0;
  } catch {
    results.value = [];
    totalHits.value = 0;
  } finally {
    loading.value = false;
  }
}

watch(query, (val) => {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    void runSearch(val);
  }, 150);
});

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick();
      inputRef.value?.focus();
    }
  },
);

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    emit('close');
  } else if (e.key === 'ArrowDown' && results.value.length > 0) {
    e.preventDefault();
    activeIndex.value = (activeIndex.value + 1) % results.value.length;
  } else if (e.key === 'ArrowUp' && results.value.length > 0) {
    e.preventDefault();
    activeIndex.value = (activeIndex.value - 1 + results.value.length) % results.value.length;
  } else if (e.key === 'Enter' && results.value[activeIndex.value]) {
    e.preventDefault();
    window.location.href = results.value[activeIndex.value].url;
    emit('close');
  }
}

function selectQuick(term: string) {
  query.value = term;
  void runSearch(term);
}

onBeforeUnmount(() => {
  if (debounceTimer) clearTimeout(debounceTimer);
});
</script>

<template>
  <div
    v-if="open"
    class="ct-search-backdrop"
    role="dialog"
    aria-modal="true"
    aria-label="全站检索"
    data-pagefind-ignore
    @click.self="emit('close')"
    @keydown="onKeydown"
  >
    <div class="ct-search-modal">
      <div class="ct-search-bar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
        </svg>
        <input
          ref="inputRef"
          v-model="query"
          type="search"
          class="ct-search-input"
          placeholder="搜索品牌、套餐、优惠码、客户端或故障关键词…"
          aria-label="输入搜索词"
        />
        <button v-if="query" type="button" class="ct-btn ct-btn-secondary ct-btn-sm" @click="query = ''">
          清空
        </button>
        <button type="button" class="ct-btn ct-btn-secondary ct-btn-sm" @click="emit('close')">
          ESC
        </button>
      </div>

      <div class="ct-search-quick">
        <span class="ct-quick-label ct-mono">常用词：</span>
        <button
          v-for="t in quickTerms"
          :key="t"
          type="button"
          class="ct-quick-pill"
          @click="selectQuick(t)"
        >
          {{ t }}
        </button>
      </div>

      <div class="ct-search-body">
        <div v-if="unavailable" class="ct-search-empty">
          当前为开发预览模式，Pagefind 全文索引在生产构建（dist-prod）后可用。
        </div>
        <div v-else-if="loading" class="ct-search-empty">正在检索全站索引…</div>
        <div v-else-if="query.trim() && results.length === 0" class="ct-search-empty">
          未找到与「{{ query }}」匹配的页面。建议缩短关键词，或前往 <a href="/brands/" @click="emit('close')">30 家品牌大全</a> 与 <a href="/faq/" @click="emit('close')">120 条 FAQ</a>。
        </div>
        <template v-else-if="results.length > 0">
          <div class="ct-search-stats ct-mono">
            共命中 {{ totalHits }} 条结果（当前展示前 {{ results.length }} 条）
          </div>
          <ul class="ct-search-list">
            <li
              v-for="(item, idx) in results"
              :key="item.url"
              class="ct-search-item"
              :class="{ 'is-active': idx === activeIndex }"
            >
              <a :href="item.url" class="ct-search-link" @click="emit('close')">
                <div class="ct-search-title">{{ item.title }}</div>
                <div class="ct-search-excerpt" v-html="item.excerpt"></div>
                <div class="ct-search-url ct-mono">{{ item.url }}</div>
              </a>
            </li>
          </ul>
        </template>
        <div v-else class="ct-search-empty">
          输入品牌名（如快狸、极连云）、技术词（如 IEPL、VLESS、TUN）或报错词（如 403、超时）即可检索全站。
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ct-search-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(20, 21, 19, 0.62);
  z-index: 120;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 72px 16px 24px;
}

.ct-search-modal {
  width: min(740px, 100%);
  max-height: calc(100vh - 110px);
  display: flex;
  flex-direction: column;
  background: var(--ct-bg-canvas);
  border: 1.5px solid var(--ct-aluminum);
  border-radius: 24px;
  box-shadow: var(--ct-shadow-chassis);
  overflow: hidden;
}

.ct-search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  background: var(--ct-bg-surface);
  border-bottom: 1px solid var(--ct-aluminum-light);
}

.ct-search-input {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  color: var(--ct-ink-primary);
  font-size: 16px;
  font-family: var(--ct-font-sans);
  outline: none;
}

.ct-search-quick {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  background: var(--ct-bg-recessed);
  border-bottom: 1px solid var(--ct-aluminum-light);
}

.ct-quick-label {
  font-size: 11.5px;
  color: var(--ct-ink-muted);
}

.ct-quick-pill {
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid var(--ct-aluminum);
  background: var(--ct-bg-surface);
  color: var(--ct-ink-secondary);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ct-quick-pill:hover {
  border-color: var(--ct-accent);
  color: var(--ct-accent-deep);
}

.ct-search-body {
  padding: 14px 16px 20px;
  overflow-y: auto;
}

.ct-search-stats {
  font-size: 12px;
  color: var(--ct-ink-muted);
  margin-bottom: 10px;
}

.ct-search-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ct-search-item {
  border-radius: 14px;
  border: 1px solid var(--ct-aluminum-light);
  background: var(--ct-bg-surface);
}

.ct-search-item.is-active,
.ct-search-item:hover {
  border-color: var(--ct-accent);
}

.ct-search-link {
  display: block;
  padding: 12px 14px;
  text-decoration: none;
}

.ct-search-title {
  font-size: 15px;
  font-weight: 800;
  color: var(--ct-ink-primary);
  margin-bottom: 4px;
}

.ct-search-excerpt {
  font-size: 13px;
  line-height: 1.6;
  color: var(--ct-ink-secondary);
}

.ct-search-excerpt :deep(mark) {
  background: var(--ct-apricot);
  color: #181818;
  padding: 0 3px;
  border-radius: 3px;
}

.ct-search-url {
  font-size: 11.5px;
  color: var(--ct-ink-muted);
  margin-top: 6px;
}

.ct-search-empty {
  padding: 28px 12px;
  text-align: center;
  font-size: 14px;
  color: var(--ct-ink-secondary);
}
</style>
