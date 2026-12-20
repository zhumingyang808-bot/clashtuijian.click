<script setup lang="ts">
import { ref, computed } from 'vue';
import { useData, useRoute } from 'vitepress';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
import SearchModal from './components/SearchModal.vue';
import HomePage from './components/HomePage.vue';
import DocSidebar from './components/DocSidebar.vue';
import DocAside from './components/DocAside.vue';
import DocPager from './components/DocPager.vue';

const { frontmatter, page, theme } = useData();
const route = useRoute();
const searchOpen = ref(false);

const hasSidebar = computed(() => {
  if (frontmatter.value.sidebar === false) return false;
  const sidebar = theme.value.sidebar;
  if (!sidebar || Array.isArray(sidebar)) return false;
  return Object.keys(sidebar).some((key) => route.path.startsWith(key));
});

const hasAside = computed(() => frontmatter.value.aside !== false);
</script>

<template>
  <div class="ct-site-layout">
    <SiteHeader @open-search="searchOpen = true" />

    <!-- 1. 首页 -->
    <main v-if="frontmatter.layout === 'ct-home'" id="main-content" class="ct-main-flex">
      <HomePage />
    </main>

    <!-- 2. 独立 404 页面 -->
    <main v-else-if="page.isNotFound" id="main-content" class="ct-main-flex ct-not-found">
      <div class="ct-nf-card ct-surface">
        <span class="ct-code-tag ct-code-tag-accent ct-mono">ERROR 404 · NOT FOUND</span>
        <h1>404 — 未找到您访问的页面</h1>
        <p>您请求的链接不存在或已迁移。请返回首页、使用 Ctrl+K 全站搜索，或直接进入以下核心栏目：</p>
        <div class="ct-nf-links">
          <a href="/" class="ct-btn ct-btn-primary ct-btn-sm">返回首页</a>
          <a href="/ranking/" class="ct-btn ct-btn-secondary ct-btn-sm">Clash 机场排行榜</a>
          <a href="/brands/" class="ct-btn ct-btn-secondary ct-btn-sm">30 家品牌大全</a>
          <a href="/plans/" class="ct-btn ct-btn-secondary ct-btn-sm">套餐价格大全</a>
          <a href="/coupons/" class="ct-btn ct-btn-secondary ct-btn-sm">优惠码中心</a>
          <a href="/faq/" class="ct-btn ct-btn-secondary ct-btn-sm">120 条 FAQ</a>
        </div>
      </div>
    </main>

    <!-- 3. 独立 CSS Grid 文档布局（左右侧栏严格采用 sticky，天然停止于 Footer 上方） -->
    <div
      v-else
      class="ct-main-flex ct-doc-shell"
      :class="{ 'has-sidebar': hasSidebar, 'has-aside': hasAside }"
    >
      <DocSidebar v-if="hasSidebar" />

      <main id="main-content" class="ct-doc-main">
        <article class="vp-doc ct-doc-article">
          <Content />
        </article>
        <DocPager v-if="hasSidebar" />
      </main>

      <DocAside v-if="hasAside" />
    </div>

    <!-- 全宽独立 Footer：严格位于正常文档流底部，零侧栏覆盖 -->
    <SiteFooter />

    <SearchModal :open="searchOpen" @close="searchOpen = false" />
  </div>
</template>

<style scoped>
.ct-site-layout {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  padding-top: var(--vp-nav-height);
}

.ct-main-flex {
  flex: 1 0 auto;
}

.ct-doc-shell {
  width: 100%;
  max-width: 1480px;
  margin: 0 auto;
  padding: 28px 24px 56px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}

.ct-doc-shell.has-sidebar.has-aside {
  grid-template-columns: minmax(230px, 268px) minmax(0, 1fr) minmax(210px, 250px);
}

.ct-doc-shell.has-sidebar:not(.has-aside) {
  grid-template-columns: minmax(230px, 268px) minmax(0, 1fr);
}

.ct-doc-shell:not(.has-sidebar).has-aside {
  grid-template-columns: minmax(0, 1fr) minmax(220px, 260px);
}

.ct-doc-main {
  min-width: 0;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
}

.ct-doc-shell:not(.has-sidebar):not(.has-aside) .ct-doc-main {
  max-width: 960px;
}

.ct-not-found {
  padding: 72px 20px 64px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.ct-nf-card {
  max-width: 660px;
  width: 100%;
  padding: 32px;
  border-radius: 26px;
}

.ct-nf-card h1 {
  margin: 14px 0 10px;
  font-size: 28px;
  font-weight: 900;
}

.ct-nf-card p {
  margin: 0 0 20px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--ct-ink-secondary);
}

.ct-nf-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 1279px) {
  .ct-doc-shell.has-sidebar.has-aside {
    grid-template-columns: minmax(220px, 252px) minmax(0, 1fr);
  }
  .ct-doc-shell:not(.has-sidebar).has-aside {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 1023px) {
  .ct-doc-shell,
  .ct-doc-shell.has-sidebar.has-aside,
  .ct-doc-shell.has-sidebar:not(.has-aside),
  .ct-doc-shell:not(.has-sidebar).has-aside {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding: 20px 16px 48px;
  }
}
</style>
