<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useData, useRoute } from 'vitepress';

const emit = defineEmits<{ (e: 'open-search'): void }>();

const { isDark } = useData();
const route = useRoute();
const mobileOpen = ref(false);
const isScrolled = ref(false);

function onScroll() {
  if (typeof window !== 'undefined') {
    isScrolled.value = window.scrollY > 18;
  }
}

const navItems = [
  { text: '首页', link: '/' },
  { text: '机场推荐', link: '/airport/' },
  { text: '机场排行榜', link: '/ranking/', hot: true },
  { text: '套餐价格', link: '/plans/' },
  { text: '优惠码', link: '/coupons/' },
  { text: '品牌评测', link: '/brands/' },
  { text: '客户端', link: '/clients/' },
  { text: '选购指南', link: '/guides/' },
  { text: '知识库', link: '/knowledge/' },
];

function isActive(link: string): boolean {
  const path = route.path;
  if (link === '/') return path === '/' || path === '/index.html';
  return path.startsWith(link);
}

function toggleTheme() {
  isDark.value = !isDark.value;
}

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value;
}

function closeMobile() {
  mobileOpen.value = false;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && mobileOpen.value) {
    closeMobile();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    emit('open-search');
  }
}

watch(
  () => route.path,
  () => {
    closeMobile();
  },
);

watch(mobileOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : '';
  }
});

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('scroll', onScroll);
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }
});
</script>

<template>
  <header class="ct-header" :class="{ 'is-scrolled': isScrolled }" data-pagefind-ignore>
    <div class="ct-header-inner">
      <a href="/" class="ct-brand" aria-label="Clash推荐官首页">
        <img
          :src="isDark ? '/logo-dark.svg' : '/logo.svg'"
          alt="Clash推荐官"
          width="36"
          height="36"
          class="ct-brand-logo"
        />
        <span class="ct-brand-name">Clash推荐官</span>
      </a>

      <nav class="ct-nav" aria-label="主导航">
        <a
          v-for="item in navItems"
          :key="item.link"
          :href="item.link"
          class="ct-nav-link"
          :class="{ 'is-active': isActive(item.link) }"
        >
          <span>{{ item.text }}</span>
          <span v-if="item.hot" class="ct-hot-badge">热门</span>
        </a>
      </nav>

      <div class="ct-header-actions">
        <button
          type="button"
          class="ct-icon-btn ct-search-trigger"
          aria-label="全站搜索 (Ctrl+K)"
          @click="emit('open-search')"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
          </svg>
          <span class="ct-search-label">搜索</span>
          <kbd class="ct-kbd ct-mono">Ctrl K</kbd>
        </button>

        <a href="/compare/" class="ct-icon-btn ct-compare-link" aria-label="多品牌横向比较">
          <span>对比</span>
        </a>

        <button
          type="button"
          class="ct-icon-btn ct-theme-toggle"
          :aria-label="isDark ? '切换为浅色工业模式' : '切换为深色暗室模式'"
          :aria-pressed="isDark"
          @click="toggleTheme"
        >
          <span class="ct-led" :class="{ 'is-dark': isDark }" aria-hidden="true"></span>
          <span class="ct-theme-text">{{ isDark ? '暗室' : '浅色' }}</span>
        </button>

        <button
          type="button"
          class="ct-icon-btn ct-mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-controls="ct-mobile-drawer"
          aria-label="打开导航菜单"
          @click="toggleMobile"
        >
          <svg v-if="!mobileOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M6 6l12 12M18 6l-12 12" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="mobileOpen"
      id="ct-mobile-drawer"
      class="ct-mobile-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="移动端导航"
    >
      <div class="ct-mobile-drawer-panel">
        <div class="ct-mobile-drawer-head">
          <span class="ct-mono ct-code-tag">NAVIGATION · 导航</span>
          <button type="button" class="ct-btn ct-btn-secondary ct-btn-sm" @click="closeMobile">
            关闭
          </button>
        </div>
        <div class="ct-mobile-nav-list">
          <a
            v-for="item in navItems"
            :key="item.link"
            :href="item.link"
            class="ct-mobile-nav-item"
            :class="{ 'is-active': isActive(item.link) }"
            @click="closeMobile"
          >
            <span>{{ item.text }}</span>
            <span v-if="item.hot" class="ct-hot-badge">热门</span>
          </a>
          <a href="/compare/" class="ct-mobile-nav-item" @click="closeMobile">
            <span>多品牌横向比较器</span>
          </a>
          <a href="/faq/" class="ct-mobile-nav-item" @click="closeMobile">
            <span>120 条高频问题库</span>
          </a>
          <a href="/troubleshooting/" class="ct-mobile-nav-item" @click="closeMobile">
            <span>订阅与连接故障排查</span>
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.ct-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--vp-nav-height);
  z-index: 60;
  background: color-mix(in srgb, var(--ct-bg-canvas) 90%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--ct-aluminum-light);
  transition: height 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.ct-header.is-scrolled {
  height: 60px;
  border-bottom-color: var(--ct-aluminum);
  box-shadow: 0 6px 22px rgba(24, 24, 24, 0.08);
}

.ct-header-inner {
  max-width: 1460px;
  height: 100%;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.ct-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.ct-brand-logo {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: block;
}

.ct-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.ct-brand-name {
  font-size: 16px;
  font-weight: 900;
  color: var(--ct-ink-primary);
  letter-spacing: -0.02em;
}

.ct-brand-serial {
  font-size: 10px;
  color: var(--ct-ink-muted);
  margin-top: 2px;
}

.ct-nav {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}

.ct-nav::-webkit-scrollbar {
  display: none;
}

.ct-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 8px 11px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ct-ink-secondary);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.ct-nav-link:hover {
  background: var(--ct-bg-recessed);
  color: var(--ct-ink-primary);
}

.ct-nav-link.is-active {
  background: var(--ct-bg-surface);
  color: var(--ct-accent-deep);
  box-shadow: inset 0 0 0 1px var(--ct-aluminum);
}

.ct-hot-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  background: linear-gradient(180deg, #ff6a3a 0%, #e64a19 100%);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
  line-height: 1.4;
}

.ct-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.ct-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 38px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid var(--ct-aluminum);
  background: var(--ct-bg-surface);
  color: var(--ct-ink-primary);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: border-color 0.15s ease, transform 0.1s ease;
}

.ct-icon-btn:hover {
  border-color: var(--ct-ink-secondary);
}

.ct-kbd {
  font-size: 11px;
  padding: 2px 5px;
  border-radius: 5px;
  background: var(--ct-bg-recessed);
  border: 1px solid var(--ct-aluminum);
  color: var(--ct-ink-muted);
}

.ct-led {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ff5722;
  box-shadow: 0 0 0 2px rgba(255, 87, 34, 0.22);
}

.ct-led.is-dark {
  background: #ffd477;
  box-shadow: 0 0 8px rgba(255, 212, 119, 0.65);
}

.ct-mobile-toggle {
  display: none;
  width: 42px;
  padding: 0;
}

.ct-mobile-drawer {
  position: fixed;
  inset: var(--vp-nav-height) 0 0 0;
  background: rgba(20, 21, 19, 0.55);
  z-index: 80;
  display: flex;
  justify-content: flex-end;
}

.ct-mobile-drawer-panel {
  width: min(340px, 88vw);
  height: 100%;
  background: var(--ct-bg-canvas);
  border-left: 1px solid var(--ct-aluminum);
  padding: 20px;
  overflow-y: auto;
}

.ct-mobile-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.ct-mobile-nav-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ct-mobile-nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 16px;
  border-radius: 12px;
  background: var(--ct-bg-surface);
  border: 1px solid var(--ct-aluminum-light);
  color: var(--ct-ink-primary);
  text-decoration: none;
  font-size: 15px;
  font-weight: 700;
}

.ct-mobile-nav-item.is-active {
  border-color: var(--ct-accent);
  color: var(--ct-accent-deep);
}

@media (max-width: 1180px) {
  .ct-nav {
    display: none;
  }
  .ct-mobile-toggle {
    display: inline-flex;
  }
}

@media (max-width: 640px) {
  .ct-header-inner {
    padding: 0 12px;
  }
  .ct-kbd,
  .ct-compare-link,
  .ct-theme-text,
  .ct-brand-serial {
    display: none;
  }
  .ct-search-label {
    display: none;
  }
  .ct-icon-btn {
    padding: 0 10px;
  }
}
</style>
