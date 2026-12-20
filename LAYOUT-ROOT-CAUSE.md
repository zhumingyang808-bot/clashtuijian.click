# LAYOUT-ROOT-CAUSE.md — V1.1 布局遮挡与页脚覆盖根因分析与结构性修复

## 1. 缺陷复现与证据
修复前已在真实 Chromium 1440×900 视口下完整复现三张截图反馈的全部问题，留存证据位于 `reports/screenshots/before-v1.1.1/`：
- `kuaili-bottom.png`：左侧 `.VPSidebar` 完全覆盖 Footer 品牌 Logo、简介左半部与底部版权文字；右侧 `.aside-container` 延伸覆盖 Footer 右侧栏目与链接。
- `article-bottom.png`：文章滚到底部（阅读进度 100%）时，左侧目录与右侧本页目录/快捷入口双双穿透 Footer。
- `ranking-bottom.png`：正文结束与 Footer 之间存在默认 `.VPDoc` 下边距叠加 Footer `margin-top: 72px` 造成的大面积空白。

## 2. 真实 CSS / 组件架构根因
1. **DefaultTheme 固定定位脱离文档流**：VitePress 默认主题 `<Layout>` 对左侧 `.VPSidebar` 采用 `position: fixed; top: 70px; bottom: 0; left: 0; width: 272px`，对右侧 `.VPDoc .aside-container` 采用 `position: fixed; top: 0; height: 100vh;`。
2. **Footer 与侧栏不在同一布局边界**：自定义 `<SiteFooter />` 挂载在 `#layout-bottom` 插槽中，位于全宽正常文档流底部，但并未受控于 DefaultTheme 的固定定位视口层，导致滚动至页面末尾时左右两栏 `fixed` 容器直接叠盖在 Footer 之上。
3. **旧自动化测试盲区**：V1.0/V1.1 的 `audit-browser.mjs` 仅检测 `scrollWidth > innerWidth` 横向溢出，未检测不同滚动深度下侧栏与 Footer 的可视矩形交集及 `document.elementFromPoint()` 命中拦截。

## 3. 结构性修复方案（非 z-index 掩盖）
彻底弃用 DefaultTheme 固定侧栏外壳，在 `docs/.vitepress/theme/Layout.vue` 中建立独立清晰的三段式文档流架构：
- 顶层容器 `.ct-site-layout`：`display: flex; flex-direction: column; min-height: 100dvh; padding-top: var(--vp-nav-height);`
- 独立文档区 `.ct-doc-shell`：采用 CSS Grid 三栏（`minmax(230px, 268px) minmax(0, 1fr) minmax(210px, 250px)`，`align-items: start; gap: 32px; padding: 28px 24px 56px;`）
  - 左侧 [DocSidebar.vue](file:///c:/Users/Lenovo/Desktop/马来/clashtuijian.click/docs/.vitepress/theme/components/DocSidebar.vue)：`position: sticky; top: calc(var(--vp-nav-height) + 18px);` 配合内部滚动区 `max-height: calc(100dvh - var(--vp-nav-height) - 36px); overflow-y: auto;` 与 6px 奶油灰细滚动条。
  - 中间正文区 `.ct-doc-main`：`<article class="vp-doc ct-doc-article"><Content /></article>` + [DocPager.vue](file:///c:/Users/Lenovo/Desktop/马来/clashtuijian.click/docs/.vitepress/theme/components/DocPager.vue)，正文结束至 Footer 保留合理 56px 间距，消除多余空白。
  - 右侧 [DocAside.vue](file:///c:/Users/Lenovo/Desktop/马来/clashtuijian.click/docs/.vitepress/theme/components/DocAside.vue)：`position: sticky; top: calc(var(--vp-nav-height) + 18px);` 配合内部滚动区 `max-height: calc(100dvh - var(--vp-nav-height) - 36px); overflow-y: auto;`，统一承载阅读进度、本页目录、「快捷入口」与快狸编辑首选卡。
- 全宽独立 `<SiteFooter />`：严格置于 `.ct-doc-shell` 之后的正常文档流中，`margin-top: 0`。当页面滚到底部时，左右 `sticky` 侧栏随 `.ct-doc-shell` 边界自然停止于 Footer 上方，从根源上杜绝任何遮挡。
