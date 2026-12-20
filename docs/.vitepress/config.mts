import { defineConfig } from 'vitepress';
import { fileURLToPath, URL } from 'node:url';
import { ARTICLES } from '../../src/data/articles';
import { BRANDS } from '../../src/data/brands';

const IS_PROD_INDEXABLE = process.env.PUBLIC_INDEXABLE === 'true';
const SITE_URL = 'https://clashtuijian.click';
const SITE_TITLE = 'Clash推荐官';

function buildSidebar() {
  const bySection = (sec: string) =>
    ARTICLES.filter((a) => a.section === sec).map((a) => ({
      text: a.title,
      link: a.url,
    }));

  return {
    '/airport/': [
      {
        text: '机场选购中心',
        items: [
          { text: 'Clash 机场选购总览', link: '/airport/' },
          { text: '便宜机场推荐', link: '/airport/cheap/' },
          { text: '稳定机场选择', link: '/airport/stable/' },
          { text: '高速机场选择', link: '/airport/high-speed/' },
          { text: '高性价比机场', link: '/airport/value/' },
          { text: '专线机场（IEPL/IPLC）', link: '/airport/dedicated/' },
          { text: '月付机场', link: '/airport/monthly/' },
          { text: '年付机场', link: '/airport/yearly/' },
          { text: '不限时一次性机场', link: '/airport/unlimited/' },
        ],
      },
      {
        text: '核心工具与榜单',
        items: [
          { text: 'Clash 机场排行榜', link: '/ranking/' },
          { text: '30 家品牌档案大全', link: '/brands/' },
          { text: '套餐价格大全', link: '/plans/' },
          { text: '多品牌横向比较器', link: '/compare/' },
          { text: '机场优惠码中心', link: '/coupons/' },
        ],
      },
    ],
    '/brands/': [
      {
        text: '编辑精选前六品牌',
        items: BRANDS.slice(0, 6).map((b) => ({
          text: `${b.shortCode} ${b.name}`,
          link: `/brands/${b.slug}/`,
        })),
      },
      {
        text: '全部收录品牌档案（第 7–30）',
        collapsed: false,
        items: BRANDS.slice(6).map((b) => ({
          text: `${b.shortCode} ${b.name}`,
          link: `/brands/${b.slug}/`,
        })),
      },
    ],
    '/guides/': [
      {
        text: '选购与对比深度指南',
        items: [{ text: '选购指南总览', link: '/guides/' }, ...bySection('guides')],
      },
      {
        text: '关联栏目',
        items: [
          { text: 'Clash 机场排行榜', link: '/ranking/' },
          { text: '多品牌横向比较', link: '/compare/' },
          { text: '机场优惠码中心', link: '/coupons/' },
        ],
      },
    ],
    '/nodes/': [
      {
        text: '节点与线路技术',
        items: [{ text: '节点与线路总览', link: '/nodes/' }, ...bySection('nodes')],
      },
      {
        text: '关联知识库',
        items: bySection('knowledge').slice(0, 5),
      },
    ],
    '/clients/': [
      {
        text: '客户端百科与指南',
        items: [{ text: '12 款客户端兼容性手册', link: '/clients/' }, ...bySection('clients')],
      },
    ],
    '/ai/': [
      {
        text: 'AI 工具与流媒体专题',
        items: [{ text: 'AI 与流媒体总览', link: '/ai/' }, ...bySection('ai')],
      },
    ],
    '/troubleshooting/': [
      {
        text: '订阅与连接故障排查',
        items: [{ text: '故障排查总览', link: '/troubleshooting/' }, ...bySection('troubleshooting')],
      },
      {
        text: '120 条高频问题库',
        items: [{ text: '查看全部 120 条 FAQ', link: '/faq/' }],
      },
    ],
    '/knowledge/': [
      {
        text: '网络与代理技术知识库',
        items: [{ text: '网络知识库总览', link: '/knowledge/' }, ...bySection('knowledge')],
      },
      {
        text: '节点与线路专题',
        items: bySection('nodes'),
      },
    ],
  };
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_TITLE,
  description:
    'Clash推荐官提供Clash机场推荐、Clash节点推荐、订阅套餐价格对比及机场排行榜，涵盖稳定机场、便宜机场、专线线路、优惠码和客户端选购指南。',
  cleanUrls: false,
  outDir: IS_PROD_INDEXABLE ? '../dist-prod' : '../dist-preview',
  lastUpdated: false,
  appearance: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#F5F3ED' }],
    ['meta', { property: 'og:site_name', content: SITE_TITLE }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og-cover.svg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ...(IS_PROD_INDEXABLE
      ? []
      : [['meta', { name: 'robots', content: 'noindex, nofollow' }] as [string, Record<string, string>]]),
  ],
  transformPageData(pageData) {
    const relPath = pageData.relativePath;
    let routePath = '/' + relPath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/');
    if (routePath === '/404/') routePath = '/404.html';
    if (routePath === '//') routePath = '/';
    const canonical = `${SITE_URL}${routePath}`;
    const isNoIndexPage =
      !IS_PROD_INDEXABLE ||
      pageData.frontmatter.noindex === true ||
      relPath === '404.md' ||
      relPath === 'search/index.md';

    pageData.frontmatter.head ??= [];
    const head = pageData.frontmatter.head as Array<[string, Record<string, string>, string?]>;

    if (relPath !== '404.md') {
      head.push(['link', { rel: 'canonical', href: canonical }]);
      head.push(['meta', { property: 'og:url', content: canonical }]);
    }
    const pageTitle = pageData.frontmatter.seoTitle || pageData.title || SITE_TITLE;
    const pageDesc =
      pageData.frontmatter.description ||
      'Clash推荐官提供Clash机场推荐、Clash节点推荐、订阅套餐价格对比及机场排行榜。';

    head.push(['meta', { property: 'og:title', content: pageTitle }]);
    head.push(['meta', { property: 'og:description', content: pageDesc }]);
    head.push([
      'meta',
      { property: 'og:type', content: pageData.frontmatter.schemaType === 'Article' ? 'article' : 'website' },
    ]);

    if (isNoIndexPage && IS_PROD_INDEXABLE) {
      head.push(['meta', { name: 'robots', content: 'noindex, follow' }]);
    }

    // Build real JSON-LD per page
    const schemas: Record<string, unknown>[] = [];
    if (routePath === '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_TITLE,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.svg`,
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_TITLE,
        url: `${SITE_URL}/`,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_URL}/#organization` },
      });
    } else if (relPath !== '404.md') {
      const segments = routePath.split('/').filter(Boolean);
      const breadcrumbItems: Array<Record<string, unknown>> = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` },
      ];
      let acc = '';
      const labelMap: Record<string, string> = {
        ranking: '机场排行榜',
        airport: '机场选购中心',
        brands: '品牌大全',
        plans: '套餐价格',
        compare: '多品牌比较',
        coupons: '机场优惠码',
        clients: '客户端百科',
        nodes: '节点与线路',
        guides: '选购指南',
        ai: 'AI工具专题',
        troubleshooting: '故障排查',
        knowledge: '网络知识库',
        faq: '高频问题',
        articles: '文章归档',
      };
      segments.forEach((seg, idx) => {
        acc += `/${seg}`;
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? pageData.title : labelMap[seg] || seg,
          item: `${SITE_URL}${acc}/`,
        });
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      });

      if (pageData.frontmatter.schemaType === 'Article') {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: pageData.title,
          description: pageDesc,
          url: canonical,
          inLanguage: 'zh-CN',
          datePublished: pageData.frontmatter.datePublished || '2026-12-20',
          dateModified: pageData.frontmatter.dateModified || '2026-12-20',
          author: { '@type': 'Organization', name: SITE_TITLE, url: `${SITE_URL}/` },
          publisher: {
            '@type': 'Organization',
            name: SITE_TITLE,
            logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.svg` },
          },
          image: `${SITE_URL}/og-cover.svg`,
        });
      } else if (pageData.frontmatter.schemaType === 'ItemList') {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: pageData.title,
          description: pageDesc,
          url: canonical,
          numberOfItems: BRANDS.length,
          itemListElement: BRANDS.slice(0, 10).map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.name,
            url: `${SITE_URL}/brands/${b.slug}/`,
          })),
        });
      } else {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: pageData.title,
          description: pageDesc,
          url: canonical,
          inLanguage: 'zh-CN',
        });
      }
    }

    for (const s of schemas) {
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(s)]);
    }
  },
  themeConfig: {
    siteTitle: SITE_TITLE,
    sidebar: buildSidebar(),
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    darkModeSwitchLabel: '主题切换',
    sidebarMenuLabel: '目录导航',
    returnToTopLabel: '返回顶部',
  },
  vite: {
    resolve: {
      alias: {
        '@data': fileURLToPath(new URL('../../src/data', import.meta.url)),
        '@lib': fileURLToPath(new URL('../../src/lib', import.meta.url)),
      },
    },
    build: {
      chunkSizeWarningLimit: 900,
    },
  },
});
