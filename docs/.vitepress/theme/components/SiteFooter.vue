<script setup lang="ts">
import { useData } from 'vitepress';
const { isDark } = useData();

const columns = [
  {
    id: 'airports',
    title: '机场推荐',
    links: [
      { text: 'Clash机场排行榜', href: '/ranking/' },
      { text: '机场选购中心', href: '/airport/' },
      { text: '品牌大全', href: '/brands/' },
      { text: '机场优惠码', href: '/coupons/' },
      { text: '套餐价格大全', href: '/plans/' },
      { text: '多品牌横向比较', href: '/compare/' },
    ],
  },
  {
    id: 'guides',
    title: '教程与工具',
    links: [
      { text: '客户端兼容性百科', href: '/clients/' },
      { text: '节点与专线知识', href: '/nodes/' },
      { text: 'AI工具与流媒体', href: '/ai/' },
      { text: '订阅故障排查', href: '/troubleshooting/' },
      { text: '常见问题', href: '/faq/' },
      { text: '全部原创文章', href: '/articles/' },
    ],
  },
  {
    id: 'about',
    title: '关于本站',
    links: [
      { text: '关于Clash推荐官', href: '/about/' },
      { text: '编辑方法', href: '/editorial-policy/' },
      { text: '数据来源', href: '/changelog/' },
      { text: '推广披露', href: '/editorial-policy/' },
      { text: '信息纠错', href: '/corrections/' },
      { text: '隐私政策', href: '/privacy/' },
      { text: '使用条款', href: '/terms/' },
    ],
  },
];
</script>

<template>
  <footer class="ct-footer" data-pagefind-ignore>
    <div class="ct-footer-inner">
      <!-- 桌面四栏 / 平板两栏 -->
      <div class="ct-footer-grid">
        <!-- 第一栏：品牌介绍 -->
        <div class="ct-footer-brand-col">
          <a href="/" class="ct-footer-brand">
            <img
              :src="isDark ? '/logo-dark.svg' : '/logo.svg'"
              alt="Clash推荐官"
              width="38"
              height="38"
              class="ct-footer-logo"
            />
            <span class="ct-footer-title">Clash推荐官</span>
          </a>
          <p class="ct-footer-desc">
            面向中文用户的 Clash 机场推荐、套餐价格对比、30 家品牌独立档案与多平台客户端使用指南，专注透明单价核算与实用排障文档。
          </p>
          <p class="ct-footer-disclosure">
            推广披露：部分外部服务商注册入口含商业推广关系，不增加您的实际支付价格；套餐与优惠以服务商结算页为准。
          </p>
        </div>

        <!-- 桌面/平板展示三组导航栏 -->
        <div v-for="col in columns" :key="col.id" class="ct-footer-nav-col">
          <div class="ct-footer-heading">{{ col.title }}</div>
          <ul class="ct-footer-list">
            <li v-for="l in col.links" :key="l.text">
              <a :href="l.href">{{ l.text }}</a>
            </li>
          </ul>
        </div>
      </div>

      <!-- 移动端折叠栏目（≤640px 显示，保留完整可访问链接） -->
      <div class="ct-footer-mobile-accordions">
        <details v-for="col in columns" :key="col.id" class="ct-footer-acc" open>
          <summary class="ct-footer-acc-head">{{ col.title }}</summary>
          <ul class="ct-footer-list ct-footer-acc-list">
            <li v-for="l in col.links" :key="l.text">
              <a :href="l.href">{{ l.text }}</a>
            </li>
          </ul>
        </details>
      </div>

      <!-- 底部版权区 -->
      <div class="ct-footer-bottom">
        <span>© 2026 Clash推荐官 · 保留所有权利</span>
        <div class="ct-footer-bottom-links">
          <a href="/sitemap.xml">XML网站地图</a>
          <a href="/rss.xml">RSS订阅</a>
          <a href="/sitemap/">HTML网站地图</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ct-footer {
  position: relative;
  width: 100%;
  margin-top: 0;
  background: var(--ct-bg-recessed);
  border-top: 1.5px solid var(--ct-aluminum);
  padding: 48px 0 28px;
}

.ct-footer-inner {
  width: 100%;
  max-width: 1380px;
  margin: 0 auto;
  padding: 0 24px;
}

.ct-footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 36px;
  align-items: start;
}

.ct-footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  text-decoration: none;
  margin-bottom: 14px;
}

.ct-footer-logo {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: block;
}

.ct-footer-title {
  font-size: 18px;
  font-weight: 900;
  color: var(--ct-ink-primary);
  letter-spacing: -0.02em;
}

.ct-footer-desc {
  margin: 0 0 12px;
  font-size: 13.5px;
  line-height: 1.72;
  color: var(--ct-ink-secondary);
}

.ct-footer-disclosure {
  margin: 0;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--ct-bg-surface);
  border: 1px solid var(--ct-aluminum-light);
  font-size: 12px;
  line-height: 1.65;
  color: var(--ct-ink-muted);
}

.ct-footer-heading {
  font-size: 14px;
  font-weight: 800;
  color: var(--ct-ink-primary);
  margin-bottom: 14px;
}

.ct-footer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.ct-footer-list a {
  display: inline-block;
  font-size: 13.5px;
  line-height: 1.45;
  color: var(--ct-ink-secondary);
  text-decoration: none;
  transition: color 0.14s ease;
}

.ct-footer-list a:hover {
  color: var(--ct-accent-deep);
  text-decoration: underline;
}

.ct-footer-mobile-accordions {
  display: none;
}

.ct-footer-bottom {
  margin-top: 34px;
  padding-top: 20px;
  border-top: 1px solid var(--ct-aluminum);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  color: var(--ct-ink-muted);
}

.ct-footer-bottom-links {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}

.ct-footer-bottom-links a {
  color: var(--ct-ink-secondary);
  text-decoration: none;
  font-weight: 600;
}

.ct-footer-bottom-links a:hover {
  color: var(--ct-accent-deep);
  text-decoration: underline;
}

@media (max-width: 1023px) {
  .ct-footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
  }
}

@media (max-width: 640px) {
  .ct-footer {
    padding: 36px 0 24px;
  }
  .ct-footer-inner {
    padding: 0 16px;
  }
  .ct-footer-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .ct-footer-nav-col {
    display: none;
  }
  .ct-footer-mobile-accordions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 20px;
  }
  .ct-footer-acc {
    border-radius: 14px;
    background: var(--ct-bg-surface);
    border: 1px solid var(--ct-aluminum-light);
    padding: 0 14px;
  }
  .ct-footer-acc-head {
    padding: 12px 0;
    font-size: 14px;
    font-weight: 800;
    color: var(--ct-ink-primary);
    cursor: pointer;
  }
  .ct-footer-acc-list {
    padding: 0 0 14px;
    gap: 10px;
  }
}
</style>
