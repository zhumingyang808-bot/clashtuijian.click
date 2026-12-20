<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue';
import { useData, useRoute } from 'vitepress';

interface SidebarLinkItem {
  text: string;
  link: string;
}

interface SidebarGroup {
  text: string;
  collapsed?: boolean;
  items: SidebarLinkItem[];
}

const { theme } = useData();
const route = useRoute();

const collapsedMap = ref<Record<string, boolean>>({});
const mobileOpen = ref(false);
const navRef = ref<HTMLElement | null>(null);

const groups = computed<SidebarGroup[]>(() => {
  const sidebar = theme.value.sidebar;
  if (!sidebar || Array.isArray(sidebar)) return [];
  const path = route.path;
  // Find longest matching prefix
  const keys = Object.keys(sidebar).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (path.startsWith(key)) {
      return sidebar[key] as SidebarGroup[];
    }
  }
  return [];
});

function isActive(link: string): boolean {
  const current = route.path.replace(/index\.html$/, '');
  const target = link.replace(/index\.html$/, '');
  return current === target || (current + '/') === target || current === (target + '/');
}

function toggleGroup(title: string) {
  collapsedMap.value[title] = !collapsedMap.value[title];
}

function isCollapsed(g: SidebarGroup): boolean {
  if (g.text in collapsedMap.value) return collapsedMap.value[g.text];
  // Auto-expand if contains active route
  if (g.items.some((item) => isActive(item.link))) return false;
  return Boolean(g.collapsed);
}

watch(
  () => route.path,
  async () => {
    mobileOpen.value = false;
    await nextTick();
    const activeEl = navRef.value?.querySelector('.is-active') as HTMLElement | null;
    if (activeEl && navRef.value) {
      const containerTop = navRef.value.getBoundingClientRect().top;
      const itemTop = activeEl.getBoundingClientRect().top;
      const offset = itemTop - containerTop - navRef.value.clientHeight / 3;
      if (Math.abs(offset) > 60) {
        navRef.value.scrollTop = Math.max(0, navRef.value.scrollTop + offset);
      }
    }
  },
  { immediate: true },
);
</script>

<template>
  <aside v-if="groups.length > 0" class="ct-doc-sidebar" aria-label="栏目文档导航" data-pagefind-ignore>
    <!-- 移动端/平板折叠目录按钮 -->
    <div class="ct-sidebar-mobile-bar">
      <button
        type="button"
        class="ct-btn ct-btn-secondary ct-btn-sm ct-sidebar-mobile-btn"
        :aria-expanded="mobileOpen"
        @click="mobileOpen = !mobileOpen"
      >
        <span>{{ mobileOpen ? '收起栏目目录' : '展开栏目目录' }}</span>
      </button>
    </div>

    <nav
      ref="navRef"
      class="ct-sidebar-scroll"
      :class="{ 'is-mobile-open': mobileOpen }"
      aria-label="左侧多级导航"
    >
      <div v-for="g in groups" :key="g.text" class="ct-sb-group">
        <button
          type="button"
          class="ct-sb-group-btn"
          :aria-expanded="!isCollapsed(g)"
          @click="toggleGroup(g.text)"
        >
          <span class="ct-sb-group-title">{{ g.text }}</span>
          <span class="ct-sb-chevron" :class="{ 'is-closed': isCollapsed(g) }" aria-hidden="true">▾</span>
        </button>

        <ul v-show="!isCollapsed(g)" class="ct-sb-list">
          <li v-for="item in g.items" :key="item.link">
            <a
              :href="item.link"
              class="ct-sb-link"
              :class="{ 'is-active': isActive(item.link) }"
              :aria-current="isActive(item.link) ? 'page' : undefined"
            >
              {{ item.text }}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </aside>
</template>

<style scoped>
.ct-doc-sidebar {
  position: sticky;
  top: calc(var(--vp-nav-height) + 18px);
  align-self: start;
  min-width: 0;
}

.ct-sidebar-mobile-bar {
  display: none;
  margin-bottom: 12px;
}

.ct-sidebar-mobile-btn {
  width: 100%;
  justify-content: space-between;
}

.ct-sidebar-scroll {
  max-height: calc(100dvh - var(--vp-nav-height) - 36px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 16px 14px 18px;
  border-radius: 20px;
  background: var(--ct-bg-recessed);
  border: 1px solid var(--ct-aluminum);
  scrollbar-width: thin;
  scrollbar-color: rgba(110, 108, 100, 0.45) transparent;
}

.ct-sidebar-scroll::-webkit-scrollbar {
  width: 6px;
}

.ct-sidebar-scroll::-webkit-scrollbar-track {
  background: transparent;
  margin: 8px 0;
}

.ct-sidebar-scroll::-webkit-scrollbar-thumb {
  background: rgba(110, 108, 100, 0.38);
  border-radius: 99px;
}

.ct-sidebar-scroll::-webkit-scrollbar-thumb:hover {
  background: rgba(110, 108, 100, 0.62);
}

:global(html.dark) .ct-sidebar-scroll {
  scrollbar-color: rgba(190, 188, 178, 0.35) transparent;
}

:global(html.dark) .ct-sidebar-scroll::-webkit-scrollbar-thumb {
  background: rgba(190, 188, 178, 0.32);
}

.ct-sb-group + .ct-sb-group {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--ct-aluminum-light);
}

.ct-sb-group-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 6px 8px;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  color: var(--ct-ink-primary);
  font-size: 13px;
  font-weight: 800;
}

.ct-sb-chevron {
  font-size: 12px;
  color: var(--ct-ink-muted);
  transition: transform 0.16s ease;
}

.ct-sb-chevron.is-closed {
  transform: rotate(-90deg);
}

.ct-sb-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ct-sb-link {
  display: block;
  padding: 7px 10px;
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.45;
  color: var(--ct-ink-secondary);
  text-decoration: none;
  transition: background-color 0.14s ease, color 0.14s ease;
}

.ct-sb-link:hover {
  background: var(--ct-bg-surface);
  color: var(--ct-ink-primary);
}

.ct-sb-link.is-active {
  background: var(--ct-bg-surface);
  color: var(--ct-accent-deep);
  font-weight: 800;
  box-shadow: inset 0 0 0 1px rgba(255, 87, 34, 0.35);
}

@media (max-width: 1023px) {
  .ct-doc-sidebar {
    position: static;
    top: auto;
  }
  .ct-sidebar-mobile-bar {
    display: block;
  }
  .ct-sidebar-scroll {
    display: none;
    max-height: 55vh;
    margin-bottom: 16px;
  }
  .ct-sidebar-scroll.is-mobile-open {
    display: block;
  }
}
</style>
