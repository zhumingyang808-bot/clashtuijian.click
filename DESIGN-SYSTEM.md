# DESIGN-SYSTEM.md — Clash推荐官（奶油橙 · 未来复古工业科技）

## 1. 色彩系统（CSS Variables）

### 浅色模式（默认：象牙白摄影棚与磨砂铝）
| 语义 Token | Hex / Value | 用途 |
|---|---|---|
| `--ct-bg-canvas` | `#F5F3ED` | 页面主背景（象牙白，占比 ~65%） |
| `--ct-bg-surface` | `#FFFFFF` | 重点内容面板与卡片主体 |
| `--ct-bg-recessed` | `#ECEAE3` | 奶油灰凹槽面、侧边栏、规格表头 |
| `--ct-bg-screen` | `#242622` | 3D 终端与代码/规格嵌入式深色屏幕 |
| `--ct-ink-primary` | `#181818` | 碳墨黑主标题与核心正文（对比度 > 15:1） |
| `--ct-ink-secondary` | `#424341` | 石墨灰副文案与说明（对比度 > 9:1） |
| `--ct-ink-muted` | `#666661` | 编号、时间戳、次级标签（对比度 > 5:1） |
| `--ct-accent` | `#FF5722` | 国际橙核心按钮、拨杆、LED 状态、热门标 |
| `--ct-accent-deep` | `#C33D12` | 深橙文字链接与按压态（浅底对比度 ≥ 5.2:1） |
| `--ct-aluminum` | `#C9C9C5` | 铝合金银描边、旋钮环、刻度线 |
| `--ct-apricot` | `#FFD477` | 柔和杏黄 OLED 高亮、选中微光 |

### 深色模式（独立工业暗室：深炭灰 + 阳极黑铝 + 暖橙状态灯）
| 语义 Token | Hex / Value | 用途 |
|---|---|---|
| `--ct-bg-canvas` | `#141513` | 深炭灰主背景 |
| `--ct-bg-surface` | `#1E201D` | 黑色磨砂阳极铝卡片面 |
| `--ct-bg-recessed` | `#262824` | 凹槽、侧栏、表头 |
| `--ct-bg-screen` | `#10120F` | 深黑嵌入式 OLED 屏 |
| `--ct-ink-primary` | `#F2F0E8` | 象牙白主文字 |
| `--ct-ink-secondary` | `#B8B7AF` | 钛灰副文字 |
| `--ct-ink-muted` | `#8A8982` | 编号与辅助标签 |
| `--ct-accent` | `#FF6B3D` | 暖橙状态灯与按键强调 |
| `--ct-accent-deep` | `#FF8A65` | 深底高对比文字链接 |
| `--ct-aluminum` | `#3D403A` | 钛银暗色金属描边 |

## 2. 排版与字体系统
- **中文无衬线主字体**：`"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif`
- **精密编号与数字等宽字体**：`"JetBrains Mono", "SFMono-Regular", Consolas, ui-monospace, monospace`（配合 `font-variant-numeric: tabular-nums`）
- **标题节奏**：首页 H1 采用 `clamp(2.25rem, 4.4vw, 3.75rem)`、紧凑字距 `-0.03em`、行高 `1.12`；内页文章正文 `16px–17px`、行高 `1.85`、最大行宽 `760–840px`。

## 3. 圆角与实体按压体系
- 小型实体按键：`10px–14px`，顶部 1px 高光描边 + 底部 3px 立体底边阴影；`:active` 时 `translateY(2px)` 且底边收窄，提供真实机械按压反馈。
- 普通工业卡片：`18px–24px`，1px 铝合金描边 + 柔和多层接触阴影。
- 重点展示模块：`28px–40px`。
- 3D 终端设备外壳：`32px–48px`。

## 4. 三栏评测文档布局
- 桌面宽屏（≥1280px）：左侧工业目录 `272px` + 中间评测正文 `minmax(0, 860px)` + 右侧精密目录与关联套餐 `248px`，整体居中最大容器 `1440px`（1920px 宽屏下两侧留白克制、内容区比例饱满）。
- 中等屏幕（1024px–1279px）：保留左侧目录与宽幅正文，右侧目录折叠或下沉。
- 移动端（≤1023px）：独立顶部精简导航 + 抽屉菜单 + 可折叠文章目录 + 无横向溢出。
