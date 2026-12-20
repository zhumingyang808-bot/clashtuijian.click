/**
 * 120 条高频长尾问题库（全站统一问题台账）
 * 覆盖：选购决策、计费与优惠、订阅与协议、客户端与设备、线路与稳定、AI与流媒体、故障排查、安全与售后
 * 简单问题直接归入 /faq/ 呈现，复杂问题同步指向对应深度文章章节
 */

export interface FaqItem {
  id: number;
  category:
    | '选购决策'
    | '计费与优惠'
    | '订阅与协议'
    | '客户端与设备'
    | '线路与稳定'
    | 'AI与流媒体'
    | '故障排查'
    | '安全与合规';
  question: string;
  answer: string;
  targetUrl: string;
}

export const FAQ_120: FaqItem[] = [
  // 一、选购决策（1–15）
  { id: 1, category: '选购决策', question: 'Clash机场哪个好用？', answer: '没有单一品牌适合所有场景。日常多设备均衡使用可优先关注支持 IEPL 专线、全节点 1 倍倍率且不限设备的快狸（小狸基础版折后 ¥17.60/月 150GB）；追求 15–18 元低门槛月付可对比逐光云、光速云、极连云与光年梯；仅作备用则更适合不限时一次性流量包。', targetUrl: '/ranking/' },
  { id: 2, category: '选购决策', question: 'Clash机场在哪里买？', answer: '应通过服务商官方站点或经核验的品牌推广入口注册购买，并在付款前核对套餐流量、重置周期与实付金额。切勿在来历不明的第三方群聊或闲鱼代购渠道购买共享成品账号。', targetUrl: '/brands/' },
  { id: 3, category: '选购决策', question: 'Clash机场订阅多少钱？', answer: '本站收录的 30 家品牌中，常规月付入门档主要集中在 ¥15–¥25/月（100GB–200GB），年付轻享档如光年梯 ¥89/年、快狸森狸折后 ¥96/年，一次性不限时包则分布在 ¥99–¥399 区间。', targetUrl: '/plans/' },
  { id: 4, category: '选购决策', question: 'Clash节点哪里购买？', answer: '个人用户通常通过购买机场订阅套餐自动获取一组多地区 Clash 节点，导入客户端后即可按地区和延迟切换，无需逐个手动购买与配置单节点服务器。', targetUrl: '/nodes/clash-node-region-selection/' },
  { id: 5, category: '选购决策', question: 'Clash机场和订阅有什么区别？', answer: '“机场”指提供代理节点基础设施与账单系统的服务商，“订阅”则是服务商为您生成的加密 URL 配置链接，客户端通过该链接批量拉取并更新全部节点与分流规则。', targetUrl: '/guides/clash-subscription-checklist/' },
  { id: 6, category: '选购决策', question: '新手如何阅读机场排行榜？', answer: '阅读排行榜时应先看自身预算与计费周期偏好，再依次核对套餐折后实付价、月度流量与倍率、线路类型（IEPL/IPLC/中转）以及客户端兼容性，最后结合独立品牌档案查看适用限制。', targetUrl: '/ranking/' },
  { id: 7, category: '选购决策', question: 'Clash机场和VPN有什么区别？', answer: '传统商业 VPN 多采用全局加密隧道（如 WireGuard/OpenVPN），适合整体设备加密；Clash 机场基于代理协议（VLESS/Trojan/Hysteria2 等）配合精细域名与 IP 分流规则，国内流量直连、海外流量按策略组转发，兼顾速度与国内应用体验。', targetUrl: '/knowledge/clash-vs-vpn-vs-accelerator/' },
  { id: 8, category: '选购决策', question: '新用户第一次买机场应该选月付还是年付？', answer: '首次使用某家服务商建议优先选择月付档位试水，实际检验本地宽带晚高峰表现、节点可用性与客户端兼容度后，再决定是否转向年付或大容量方案。', targetUrl: '/guides/first-time-airport-buying-tips/' },
  { id: 9, category: '选购决策', question: '每月20元以内的Clash机场值得买吗？', answer: '20 元以内已有不少成熟选择，如快狸小狸折后 ¥17.60/月（150GB）、逐光云 ¥15/月（150GB）、光速云 ¥17/月（110GB）、极连云 ¥18/月（100GB）等，关键在于核对真实倍率与晚高峰稳定性。', targetUrl: '/guides/under-20-yuan-clash-airports/' },
  { id: 10, category: '选购决策', question: '100GB流量一个月够用吗？', answer: '以网页浏览、文字办公、AI 对话与日常社交为主的用户，每月实际消耗多在 30–80GB，100GB 通常够用；若频繁观看 1080P/4K 流媒体或同步大体积云盘文件，建议 150GB–300GB 起步。', targetUrl: '/guides/traffic-tier-100g-150g-300g/' },
  { id: 11, category: '选购决策', question: '150GB和300GB套餐该怎么选？', answer: '单人日常办公加适度高清影音选 150GB 较为均衡；若同时在电脑、手机和平板高频看视频、使用 AI 工具或多人家庭共享网络，300GB 档位更能避免月底限流。', targetUrl: '/guides/traffic-tier-100g-150g-300g/' },
  { id: 12, category: '选购决策', question: '有必要同时准备两个机场吗？', answer: '如果您依赖海外网络进行日常工作、跨境业务或高频 AI 开发，采用“主力月付 + 一家一次性不限时包作为备用”的组合成本低且能有效规避单家维护导致的业务中断。', targetUrl: '/guides/backup-airport-necessity/' },
  { id: 13, category: '选购决策', question: '老牌机场一定比新机场更好吗？', answer: '运营时间较长的品牌在运维经验与故障应急上通常更有积累，但节点负载也可能更高；判断优劣仍需结合最新套餐口径、协议支持度与您本地运营商的实测路由。', targetUrl: '/guides/clash-airport-buying-guide/' },
  { id: 14, category: '选购决策', question: '免费Clash节点为什么不建议作为主力？', answer: '公开免费节点普遍存在在线时间短、带宽极度拥挤、IP 被风控污染以及潜在中间人监听风险，仅适合临时应急查资料，不应登录敏感账号或作为长期主力。', targetUrl: '/guides/first-time-airport-buying-tips/' },
  { id: 15, category: '选购决策', question: '2027年选购Clash机场需要关注哪些变化？', answer: '重点关注 Mihomo 内核兼容（VLESS/Hysteria2 现代协议）、1 倍倍率透明计费、AI 工具分流适配以及合理周期配置，避免为过时旧协议或虚高标称带宽支付溢价。', targetUrl: '/guides/2027-clash-airport-outlook/' },

  // 二、计费与优惠（16–32）
  { id: 16, category: '计费与优惠', question: 'Clash机场有哪些付款方式？', answer: '绝大多数面向中文用户的机场面板支持支付宝与微信支付，部分同时支持 USDT 等数字货币或银行卡通道，具体以结算页面当时开放的支付接口为准。', targetUrl: '/guides/clash-subscription-checklist/' },
  { id: 17, category: '计费与优惠', question: '机场优惠码怎么使用？', answer: '在官网选定套餐进入结算页后，找到“优惠码/折扣码”输入框，粘贴对应优惠码（如快狸 kl888），点击“验证/应用”，确认应付金额确实减免后再提交付款。', targetUrl: '/guides/coupon-code-entry-guide/' },
  { id: 18, category: '计费与优惠', question: '优惠码和邀请码有什么区别？', answer: '邀请码用于注册账号时绑定推荐关系（通常已内置在注册链接参数中）；优惠码则在购买套餐结算时填写，用于直接抵扣订单金额。两者作用环节完全不同。', targetUrl: '/guides/coupon-code-entry-guide/' },
  { id: 19, category: '计费与优惠', question: '为什么使用优惠码价格不变？', answer: '常见原因包括未点击“验证”按钮、复制时前后带入空格、大小写不匹配、所选套餐不在优惠活动范围内（如部分一次性流量包或特价年付），或该优惠码仅限首次下单使用。', targetUrl: '/guides/coupon-code-not-working-fix/' },
  { id: 20, category: '计费与优惠', question: '优惠码能否与年付折扣叠加？', answer: '各家面板策略不同：部分服务商允许在季付/年付自带折扣上叠加优惠码，也有不少套餐明确限制不可叠加。下单前请务必以结算页最终显示的实付总额为准。', targetUrl: '/guides/coupon-code-not-working-fix/' },
  { id: 21, category: '计费与优惠', question: '机场套餐用完流量怎么办？', answer: '可查看后台是否提供“流量重置包”（按次立即恢复当前周期流量），或临时升级更高档位；若仅剩一两天即刷新周期，也可切换到备用一次性不限时包过渡。', targetUrl: '/guides/clash-cost-and-multiplier-analysis/' },
  { id: 22, category: '计费与优惠', question: '机场流量多久重置？', answer: '主流月付和年付周期套餐多采用“每 30 天按购买日重置”或“每月 1 日统一重置”两种规则，下单前可在套餐详情页确认具体刷新周期。', targetUrl: '/guides/monthly-yearly-onetime-comparison/' },
  { id: 23, category: '计费与优惠', question: '不限时机场会不会过期？', answer: '合规的一次性不限时流量包不按月清零流量，但前提是服务商持续正常运营且账号未违反服务条款；因此不建议一次性囤积远超 1–2 年用量的超大额流量包。', targetUrl: '/airport/unlimited/' },
  { id: 24, category: '计费与优惠', question: '购买长期套餐需要注意什么？', answer: '购买年付前需核实真实全年实付总额（而非仅看折合月均价）、每月刷新额度、是否支持中途升级以及服务商历史口碑，控制单笔预付金额在可承受范围内。', targetUrl: '/guides/low-budget-vs-long-term-cost/' },
  { id: 25, category: '计费与优惠', question: '什么是节点流量倍率？', answer: '流量倍率指使用某条节点时后台扣除流量的系数。例如 1 倍节点消耗 1GB 实扣 1GB；若使用 2 倍高成本专线节点，实际消耗 1GB 会扣除套餐内 2GB 额度。', targetUrl: '/guides/clash-cost-and-multiplier-analysis/' },
  { id: 26, category: '计费与优惠', question: '为什么全节点1倍倍率很重要？', answer: '全节点 1 倍倍率意味着标称 150GB 就是实际可用的 150GB，不会出现晚高峰或解锁节点悄悄按 2–5 倍扣费导致月底流量提前告罄的情况，成本更透明。', targetUrl: '/guides/clash-cost-and-multiplier-analysis/' },
  { id: 27, category: '计费与优惠', question: '年付折合月均价和月付价有什么区别？', answer: '年付折合月均价是全年总价除以 12 得到的摊销参考值，实际下单需一次性支付整年费用；比较套餐时应始终把月付实付价与年付总价分开核对。', targetUrl: '/guides/monthly-yearly-onetime-comparison/' },
  { id: 28, category: '计费与优惠', question: '如何计算机场套餐每GB真实成本？', answer: '月付用“折后月付价 ÷ (月流量 ÷ 倍率)”，年付用“年付总价 ÷ 已确认全年总流量”，一次性包用“总价 ÷ 买断总流量”。流量未明确公开的套餐不参与单价排名。', targetUrl: '/plans/' },
  { id: 29, category: '计费与优惠', question: '续费时价格会和首单一样吗？', answer: '若首单使用了仅限新人的优惠码，续费通常恢复原价；部分面板也提供固定续费折扣或季/年付长期档位，建议在续费前查看账单明细。', targetUrl: '/guides/low-budget-vs-long-term-cost/' },
  { id: 30, category: '计费与优惠', question: '一次性不限时流量包适合哪些人？', answer: '适合月均用量不足 20GB、偶尔出差或查资料的轻度用户，以及希望花百元左右配备长期不断期“应急备用线路”的办公人群。', targetUrl: '/airport/unlimited/' },
  { id: 31, category: '计费与优惠', question: '快狸优惠码kl888能用于哪些套餐？', answer: '根据最新品牌资料，kl888 对符合活动条件的快狸周期套餐提供 8 折参考优惠（如小狸基础版折后 ¥17.60/月、灵狸 ¥28/月、森狸年付 ¥96/年）；狸王永久包与美国静态家宽适用范围以结算页为准。', targetUrl: '/brands/kuaili/' },
  { id: 32, category: '计费与优惠', question: '购买后如果觉得不合适能退款吗？', answer: '多数机场属于数字流量即时消耗品，通常不支持无理由退款或仅在未使用流量/极短时间内酌情处理，因此首次选择强烈建议先购月付或小包验证。', targetUrl: '/guides/first-time-airport-buying-tips/' },

  // 三、订阅与协议（33–48）
  { id: 33, category: '订阅与协议', question: 'Clash机场订阅链接怎么获取？', answer: '登录机场官网后台进入“仪表盘”或“我的订阅”，点击“复制订阅地址”或“一键导入 Clash”，即可获得以 https:// 开头的专属订阅 URL。', targetUrl: '/guides/clash-subscription-checklist/' },
  { id: 34, category: '订阅与协议', question: 'Clash机场需要经常更新订阅吗？', answer: '建议在客户端开启定时自动更新（如每 24 小时一次），并在遇到节点大面积超时、新增地区节点或官方公告线路维护后手动点击更新订阅。', targetUrl: '/troubleshooting/clash-subscription-403-fix/' },
  { id: 35, category: '订阅与协议', question: '订阅链接泄露了怎么办？', answer: '立即登录机场官网后台点击“重置订阅地址/重置 UUID”，旧链接会随即失效，然后再把新生成的订阅链接重新导入您的个人设备。', targetUrl: '/guides/clash-subscription-checklist/' },
  { id: 36, category: '订阅与协议', question: 'VLESS、Trojan和Hysteria2哪个更好？', answer: 'VLESS（尤其是 Reality）轻量且抗特征识别强；Trojan 伪装标准 HTTPS 兼容性极广；Hysteria2 基于 UDP QUIC 在高丢包弱网下提速明显但部分运营商可能对 UDP 限速。日常建议优先选择同时兼容多种协议的 Mihomo 内核客户端。', targetUrl: '/knowledge/vless-trojan-hysteria2-comparison/' },
  { id: 37, category: '订阅与协议', question: '为什么老版本Clash无法导入VLESS或Hysteria2？', answer: '已归档的原版 Clash 核心不支持 VLESS Reality 与 Hysteria2 等新协议，请更换为内置 Mihomo（Clash.Meta）核心的 Clash Verge Rev、Mihomo Party 或 FlClash。', targetUrl: '/clients/mihomo-and-clash-gui-relationship/' },
  { id: 38, category: '订阅与协议', question: 'Clash规则模式、全局模式和直连模式怎么选？', answer: '日常 99% 场景应使用“规则模式（Rule）”，让国内网站直连、海外网站走代理；仅在排查分流规则遗漏时临时使用“全局模式（Global）”，切勿长期开全局刷国内视频。', targetUrl: '/knowledge/clash-rule-global-direct-modes/' },
  { id: 39, category: '订阅与协议', question: '什么是订阅转换？需要用第三方转换吗？', answer: '订阅转换用于将通用节点列表转换成 Clash YAML 格式。若服务商后台已原生提供 Clash/Mihomo 订阅链接，优先直接导入原链，减少向第三方公开订阅链接的隐私风险。', targetUrl: '/guides/clash-subscription-checklist/' },
  { id: 40, category: '订阅与协议', question: '什么是TUN模式？什么时候需要开启？', answer: 'TUN 模式通过虚拟网卡接管系统底层流量，适用于不遵循系统 HTTP 代理的命令行工具、UWP 应用与桌面程序；常规浏览器使用系统代理即可，按需开启 TUN。', targetUrl: '/knowledge/tun-mode-vs-system-proxy/' },
  { id: 41, category: '订阅与协议', question: 'Fake-IP和Redir-Host有什么区别？', answer: 'Fake-IP 为域名立即返回保留网段虚拟 IP 以消除本地 DNS 等待并加速分流，但部分依赖真实 IP 的局域网工具需配置跳过；Redir-Host 则先解析真实 IP 再匹配规则。', targetUrl: '/knowledge/dns-and-fake-ip-explained/' },
  { id: 42, category: '订阅与协议', question: '机场更换域名后应该怎么办？', answer: '通过服务商官方防失联发布页、公告频道或注册邮箱获取新域名登录后台，复制最新订阅地址替换客户端中的旧链接即可恢复更新。', targetUrl: '/troubleshooting/clash-subscription-403-fix/' },
  { id: 43, category: '订阅与协议', question: '可以在一个Clash客户端里同时导入两家机场吗？', answer: '完全可以。Clash Verge Rev、FlClash、Shadowrocket 等均支持保存多个订阅配置档位，日常一键切换，也可通过覆写组合策略组实现故障自动转移。', targetUrl: '/guides/backup-airport-necessity/' },
  { id: 44, category: '订阅与协议', question: '为什么导入订阅后节点列表是空的？', answer: '常见原因为套餐已到期、拉取时订阅格式参数不对（未选 Clash 格式）、客户端内核过旧无法解析新协议字段，或本地网络拦截了订阅域名。', targetUrl: '/troubleshooting/clash-subscription-403-fix/' },
  { id: 45, category: '订阅与协议', question: '自动选择（URL-Test）和故障转移（Fallback）怎么选？', answer: 'URL-Test 会定期测速并自动切往最低延迟节点，但频繁切换可能触发 AI 或银行风控；Fallback 仅在首选节点不可用时切换，更适合需要固定出口 IP 的办公与 AI 场景。', targetUrl: '/nodes/clash-node-region-selection/' },
  { id: 46, category: '订阅与协议', question: '什么是DNS泄漏？如何在Clash中避免？', answer: 'DNS 泄漏指代理流量对应的域名解析请求意外经由本地明文 DNS 发出。开启 Mihomo 加密上游 DNS（DoH/DoT）与 Fake-IP 或规则分流 DNS 可有效降低泄漏风险。', targetUrl: '/knowledge/dns-and-fake-ip-explained/' },
  { id: 47, category: '订阅与协议', question: 'YAML配置文件中的覆写（Override/Merge）有什么用？', answer: '覆写允许您在不修改机场原始订阅的前提下，持久化追加自定义分流规则（如把特定 AI 或公司域名固定指向某组节点），每次更新订阅后自定义规则不会被覆盖。', targetUrl: '/clients/clash-verge-rev-setup-guide/' },
  { id: 48, category: '订阅与协议', question: 'sing-box和Mihomo配置格式通用吗？', answer: '不通用。Mihomo 使用 Clash YAML 格式，sing-box 使用独立的 JSON 配置架构；但多数机场同时支持对应格式或由客户端内置解析器自动转换。', targetUrl: '/clients/mihomo-and-clash-gui-relationship/' },

  // 四、客户端与设备（49–64）
  { id: 49, category: '客户端与设备', question: '机场支持几台设备？', answer: '不同品牌策略差异明显：快狸明确标注不限同时在线设备数量，另有部分机场限制 3–5 台同时在线 IP。具体以各家套餐说明为准。', targetUrl: '/guides/unlimited-devices-real-limits/' },
  { id: 50, category: '客户端与设备', question: '机场可以手机电脑同时登录吗？', answer: '绝大多数正常套餐均支持个人名下手机、电脑、平板多端同时使用，只要不超出该套餐的并发设备或在线 IP 限制即可。', targetUrl: '/guides/unlimited-devices-real-limits/' },
  { id: 51, category: '客户端与设备', question: '机场订阅是否可以共享给他人？', answer: '即便标注“不限设备”，服务条款通常也限定为个人合理使用；若跨城市大量 IP 并发或公开转售共享，极易触发风控审计导致账号暂停。', targetUrl: '/guides/unlimited-devices-real-limits/' },
  { id: 52, category: '客户端与设备', question: 'Windows电脑推荐用哪个Clash客户端？', answer: '优先推荐开源活跃维护、基于 Mihomo 内核的 Clash Verge Rev 或 Mihomo Party；若同时需要 V2Ray/sing-box 多核心，可搭配 v2rayN。', targetUrl: '/clients/windows-client-compatibility/' },
  { id: 53, category: '客户端与设备', question: 'macOS（M系列芯片）适合哪款代理客户端？', answer: '免费开源首选 Clash Verge Rev、Mihomo Party 或 FlClash（均提供 Apple Silicon 原生包）；偏好 Apple 生态深度集成与 iCloud 同步的付费用户可考虑 Stash。', targetUrl: '/clients/macos-proxy-client-selection/' },
  { id: 54, category: '客户端与设备', question: 'Android手机用什么客户端导入Clash订阅？', answer: 'Android 端优先推荐原生支持 Mihomo 与 Clash YAML 的 FlClash；若使用 V2Ray 通用订阅则可选轻量的 v2rayNG，进阶用户也可用 sing-box 官方客户端。', targetUrl: '/clients/android-clients-and-subscription-formats/' },
  { id: 55, category: '客户端与设备', question: 'iPhone（iOS）应该买Shadowrocket还是Stash？', answer: '预算优先、追求极简上手选 Shadowrocket（约 $2.99 买断，兼容性广）；希望完整复用桌面端 Clash YAML 策略组、覆写规则与 iCloud 同步选 Stash。', targetUrl: '/clients/shadowrocket-vs-stash/' },
  { id: 56, category: '客户端与设备', question: 'iOS下载Shadowrocket需要什么条件？', answer: '需使用非中国大陆地区的 Apple ID 登录 App Store 搜索并购买正版应用，请勿使用来历不明的共享账号登录 iCloud 设置以免锁机。', targetUrl: '/clients/shadowrocket-vs-stash/' },
  { id: 57, category: '客户端与设备', question: 'Mihomo是可以直接双击打开的软件吗？', answer: '不是。Mihomo 是命令行代理核心，本身没有图形窗口；普通用户应下载集成 Mihomo 内核的图形客户端（如 Clash Verge Rev、FlClash）。', targetUrl: '/clients/mihomo-and-clash-gui-relationship/' },
  { id: 58, category: '客户端与设备', question: '路由器想全屋科学上网需要什么插件？', answer: '在支持 OpenWrt 系统的软路由或刷机路由器上安装 OpenClash 插件，导入 Clash 订阅即可实现局域网终端免装客户端透明代理。', targetUrl: '/clients/' },
  { id: 59, category: '客户端与设备', question: 'Clash Verge Rev开启TUN为什么需要安装服务模式？', answer: 'Windows 与 macOS 创建虚拟网卡和修改系统路由表需要管理员/特权服务权限，安装并启用服务模式（Service Mode）后才能稳定拉起 TUN 网卡。', targetUrl: '/clients/clash-verge-rev-setup-guide/' },
  { id: 60, category: '客户端与设备', question: '机场自带客户端和开源第三方客户端怎么选？', answer: '自研一键客户端上手快、免手动复制订阅（如快狸提供自研客户端）；开源第三方客户端（如 Clash Verge Rev）透明可控、可管理多家订阅并自定义规则，可按熟悉程度选择。', targetUrl: '/clients/' },
  { id: 61, category: '客户端与设备', question: '手机后台挂着Clash客户端很耗电怎么办？', answer: '减少不必要的频繁自动测速间隔、关闭全局日志调试、在 Android 端合理设置分应用代理并避免在弱信号环境高频重连，可明显降低后台耗电。', targetUrl: '/clients/android-clients-and-subscription-formats/' },
  { id: 62, category: '客户端与设备', question: '电脑退出Clash后浏览器打不开任何网页怎么办？', answer: '这是因为异常退出时未清除 Windows/macOS 系统代理设置。进入系统“网络与 Internet → 代理”，关闭手动代理服务器开关即可立即恢复。', targetUrl: '/troubleshooting/clash-connected-no-internet/' },
  { id: 63, category: '客户端与设备', question: 'Linux桌面用户可以用哪些Clash客户端？', answer: 'Clash Verge Rev、Mihomo Party、Clash Nyanpasu 与 FlClash 均提供 Linux 原生安装包（AppImage/deb/rpm），服务器无界面环境则可直接运行 Mihomo 或 sing-box 核心。', targetUrl: '/clients/' },
  { id: 64, category: '客户端与设备', question: '飞猫等部分机场标注“订阅导入需联系客服”是什么意思？', answer: '部分品牌出于防滥用或定制配置考虑，首次导入第三方 Clash 客户端可能需要在线客服协助获取专用订阅参数，下单前可在其官网说明中确认。', targetUrl: '/brands/feimao/' },

  // 五、线路与稳定（65–80）
  { id: 65, category: '线路与稳定', question: '机场节点越多越好吗？', answer: '并非越多越好。节点数量多但共用同一条拥挤出口仍会晚高峰卡顿；比起虚高数量，更应看核心常用地区（港/日/新/美）的入口冗余、专线品质与倍率政策。', targetUrl: '/nodes/clash-node-region-selection/' },
  { id: 66, category: '线路与稳定', question: '机场线路如何判断稳定？', answer: '重点观察三点：是否有独立国内入口冗余与专线传输（IEPL/IPLC）、20:00–23:30 晚高峰连续播放与网页加载是否出现持续丢包、以及服务商节点维护响应速度。', targetUrl: '/nodes/stability-and-high-speed-evaluation/' },
  { id: 67, category: '线路与稳定', question: 'IEPL一定比中转线路好吗？', answer: 'IEPL 走企业级内网跨境传输，在避开公网国际出口拥堵上具备结构性优势；但实际体验仍受单条专线总带宽与用户共享密度（超售比）影响，不能仅凭名称下绝对结论。', targetUrl: '/nodes/iepl-iplc-vs-relay/' },
  { id: 68, category: '线路与稳定', question: 'IEPL和IPLC有什么区别？', answer: 'IPLC 是传统端到端国际私有租用线路，IEPL 则基于以太网架构的国际专线，两者均绕开公网跨境拥堵点；在日常代理使用中，最终体验更多取决于带宽冗余与落地机质量。', targetUrl: '/nodes/iepl-iplc-vs-relay/' },
  { id: 69, category: '线路与稳定', question: 'BGP入口和专线是一回事吗？', answer: '不是。BGP 解决的是国内电信/联通/移动三网接入入口服务器的互通效率，专线解决的是跨境段传输；优质架构通常是“国内多线 BGP 入口 + 跨境 IEPL/IPLC 专线 + 优质落地机”。', targetUrl: '/nodes/bgp-and-dedicated-lines/' },
  { id: 70, category: '线路与稳定', question: 'Clash机场为什么晚上变慢？', answer: '20:00–23:30 为全网用网高峰，公网国际出口带宽拥堵叠加机场共享带宽并发激增，若节点本身存在超售或入口单线瓶颈，就会出现延迟飙升与丢包卡顿。', targetUrl: '/knowledge/evening-peak-congestion-explained/' },
  { id: 71, category: '线路与稳定', question: '香港、日本、新加坡和美国节点怎么选？', answer: '日常低延迟网页与开发首选香港/日本/新加坡；使用 ChatGPT、Claude、Gemini 等受香港地区政策限制的 AI 工具时，优先切往日本、新加坡或美国节点。', targetUrl: '/nodes/hk-jp-sg-us-node-comparison/' },
  { id: 72, category: '线路与稳定', question: '为什么客户端显示延迟很低，但看视频很卡？', answer: '客户端 URL-Test 测的是单次轻量握手响应（RTT），无法反映持续吞吐带宽与微丢包；如果节点带宽饱和或出现抖动，即使延迟 40ms 依然会缓冲卡顿。', targetUrl: '/knowledge/latency-packet-loss-jitter/' },
  { id: 73, category: '线路与稳定', question: '电信、联通、移动三大运营商选节点有差异吗？', answer: '有明显差异。同一家机场在不同省市运营商下的入口路由不同，采用国内多线 BGP 入口或三网优化的专线产品在跨运营商切换时通常波动更小。', targetUrl: '/nodes/bgp-and-dedicated-lines/' },
  { id: 74, category: '线路与稳定', question: '网络延迟、丢包和抖动哪个对体验伤害最大？', answer: '持续丢包（哪怕 3%–5%）和高抖动对网页加载、视频会议与远程 SSH 的破坏远大于单纯 150ms 的稳定高延迟，因为 TCP 重传会触发拥塞窗口骤降。', targetUrl: '/knowledge/latency-packet-loss-jitter/' },
  { id: 75, category: '线路与稳定', question: '套餐标注单节点峰值2.5Gbps代表我能跑满吗？', answer: '不代表。标称峰值通常是节点服务器端口的物理上限，实际个人下载速率仍受您本地宽带上限、Wi-Fi 吞吐、节点实时共享负载及目标源站限速制约。', targetUrl: '/nodes/stability-and-high-speed-evaluation/' },
  { id: 76, category: '线路与稳定', question: '台湾和马来西亚节点适合什么用途？', answer: '台湾节点适合中文区低延迟浏览与特定区域流媒体内容；马来西亚等东南亚节点常作为低负载分流备选或特定跨境电商区域运营参考。', targetUrl: '/nodes/hk-jp-sg-us-node-comparison/' },
  { id: 77, category: '线路与稳定', question: '什么是落地机？落地质量影响什么？', answer: '落地机是代理链路的最终海外出口服务器，直接决定目标网站看到的出口 IP 归属地、纯净度、流媒体版权库归属以及访问 AI 平台时是否频繁弹出验证码。', targetUrl: '/knowledge/native-residential-datacenter-ip/' },
  { id: 78, category: '线路与稳定', question: '直连机场为什么越来越少见？', answer: '无国内中转的海外直连线路在晚高峰极易受到国际公网出口丢包和路由绕行影响，稳定性难以保障，因此主流商业订阅已普遍转向中转或 IEPL/IPLC 专线架构。', targetUrl: '/nodes/iepl-iplc-vs-relay/' },
  { id: 79, category: '线路与稳定', question: '如何在购买前评估一家机场是否适合自己本地网络？', answer: '优先选购最低月付档位，在工作日与周末的 21:00–22:30 连续 3 天观察常用网站打开速度、AI 对话响应与长连接稳定性，再决定是否长期续费。', targetUrl: '/nodes/stability-and-high-speed-evaluation/' },
  { id: 80, category: '线路与稳定', question: '机场服务异常如何判断是本地问题还是机场故障？', answer: '先用手机 5G 热点替换家庭宽带测试同一节点，再尝试切换 2–3 个不同国家节点并更新订阅；若换网络换节点均全灭且官方公告维护，才判定为服务端异常。', targetUrl: '/troubleshooting/hotspot-works-broadband-fails/' },

  // 六、AI与流媒体（81–94）
  { id: 81, category: 'AI与流媒体', question: 'Clash机场是否支持ChatGPT？', answer: '多数主流机场通过非香港地区节点（如美国、日本、新加坡）支持访问 ChatGPT，但具体可用性随平台风控策略动态变化，建议在 Clash 中为 OpenAI 域名单独指定支持地区节点。', targetUrl: '/ai/ai-tools-airport-selection/' },
  { id: 82, category: 'AI与流媒体', question: '为什么用香港节点打不开ChatGPT和Gemini？', answer: 'OpenAI、Anthropic 与 Google Gemini 均对香港地区 IP 实施服务区域限制，在 Clash 规则中将 AI 策略组切换到美国、日本或新加坡节点即可解决。', targetUrl: '/ai/ai-tools-airport-selection/' },
  { id: 83, category: 'AI与流媒体', question: '使用Claude为什么容易触发账号风控？', answer: 'Claude 对共享机房 IP 滥用与短时间跨国跳 IP 极其敏感。建议关闭自动测速切换，为 Claude 固定单一地区纯净节点，重度商业使用可评估独享静态住宅 IP。', targetUrl: '/ai/ai-tools-airport-selection/' },
  { id: 84, category: 'AI与流媒体', question: 'DeepSeek需要挂代理节点吗？', answer: 'DeepSeek 国内可直接访问，建议将其域名设为 DIRECT 直连，既能获得更低延迟，又能避免白白消耗机场套餐流量。', targetUrl: '/ai/' },
  { id: 85, category: 'AI与流媒体', question: 'Clash机场是否适合看Netflix和Disney+？', answer: '支持流媒体解锁的专线机场通常可满足 1080P/4K 播放需求，但流媒体平台会持续更新代理段检测，购买前应核对当前解锁状态并预留充足月流量。', targetUrl: '/ai/streaming-network-requirements/' },
  { id: 86, category: 'AI与流媒体', question: '看1小时4K YouTube或Netflix大概消耗多少流量？', answer: '1080P 视频每小时约消耗 1.5–3GB，4K 高码率视频每小时可达 7–15GB；重度 4K 观影用户建议至少选择 300GB 或 1TB 大流量月付套餐。', targetUrl: '/ai/streaming-network-requirements/' },
  { id: 87, category: 'AI与流媒体', question: '什么是原生IP、住宅IP和数据中心IP？', answer: '数据中心 IP 属于云机房段，成本低但易受风控；原生 IP 指 IP 注册地与广播地一致；住宅 IP 归属当地家庭宽带 ISP，风控权重最低但价格显著高于普通共享节点。', targetUrl: '/knowledge/native-residential-datacenter-ip/' },
  { id: 88, category: 'AI与流媒体', question: 'TikTok运营和跨境电商需要买静态家宽IP吗？', answer: '普通刷视频用常规解锁节点即可；若涉及海外社媒矩阵、跨境店铺登录或广告账户长期稳定环境，固定美国静态住宅 IP（如快狸静态家宽定制类产品）能显著降低环境异常风险。', targetUrl: '/guides/cross-border-work-network-comparison/' },
  { id: 89, category: 'AI与流媒体', question: '为什么开了代理后访问Google频繁出现人机验证？', answer: '因为当前共享节点出口 IP 并发请求过多导致信誉分下降。切换同地区其他编号节点或换用低负载冷门国家节点，通常即可明显减少验证码频率。', targetUrl: '/knowledge/native-residential-datacenter-ip/' },
  { id: 90, category: 'AI与流媒体', question: '如何在Clash里同时保证国内软件快、AI工具走美国、流媒体走新加坡？', answer: '使用规则模式（Rule），在策略组中分别将 AI 规则组指向美国/日本节点、流媒体规则组指向新加坡节点、国内域名走 DIRECT，一次配置即可全自动分流。', targetUrl: '/knowledge/clash-rule-global-direct-modes/' },
  { id: 91, category: 'AI与流媒体', question: 'Cursor、GitHub Copilot等AI编程工具怎么配置代理？', answer: '在 IDE 设置中指向本地 Clash 混合端口（如 7897），或直接开启 Clash Verge Rev 的 TUN 模式，确保 API 请求与终端工具全部稳定走支持地区节点。', targetUrl: '/ai/ai-tools-airport-selection/' },
  { id: 92, category: 'AI与流媒体', question: 'Perplexity和Grok对节点地区有什么要求？', answer: 'Perplexity 对常见新加坡、日本、美国节点兼容度高；Grok 依赖 X/xAI 域名分流，建议固定欧美或日本稳定节点并保持浏览器 Cookie 与地区一致。', targetUrl: '/ai/' },
  { id: 93, category: 'AI与流媒体', question: '跨境远程会议（Zoom/Teams/Google Meet）最看重什么指标？', answer: '音视频会议对瞬时带宽要求不高，但对双向低抖动、零丢包和 UDP/TCP 稳定性极其敏感，应优先选用专线且支持稳定长连接的节点。', targetUrl: '/guides/cross-border-work-network-comparison/' },
  { id: 94, category: 'AI与流媒体', question: '机场宣传的“流媒体全解锁”是永久保证吗？', answer: '不是。流媒体与 AI 平台的 IP 库和风控策略会不定期调整，机场侧也会随之维护切换解锁落地，因此解锁状态属于动态能力而非永久不变的静态承诺。', targetUrl: '/ai/streaming-network-requirements/' },

  // 七、故障排查（95–110）
  { id: 95, category: '故障排查', question: 'Clash机场为什么全部超时（Timeout）？', answer: '按顺序排查：1）系统时间是否偏差超过 60 秒；2）套餐是否到期或流量耗尽；3）手动更新订阅；4）检查是否开了旧版内核不支持新协议；5）切换手机热点测试本地宽带。', targetUrl: '/troubleshooting/clash-nodes-all-timeout-fix/' },
  { id: 96, category: '故障排查', question: 'Clash订阅更新失败返回403怎么解决？', answer: '403 多由请求头 UA 被拦截、订阅令牌已重置或临时风控触发引起。可尝试勾选“通过代理更新订阅”、重新从官网复制最新链接，或更换新版客户端 UA。', targetUrl: '/troubleshooting/clash-subscription-403-fix/' },
  { id: 97, category: '故障排查', question: 'Clash显示节点正常（绿字延迟）却打不开网页怎么办？', answer: '优先检查“系统代理”开关是否真的已开启、浏览器是否装了 SwitchyOmega 等代理插件抢占端口、系统代理残留或 Fake-IP DNS 缓存异常。', targetUrl: '/troubleshooting/clash-connected-no-internet/' },
  { id: 98, category: '故障排查', question: '为什么手机热点能连上机场，家里宽带却连不上？', answer: '通常是家庭宽带 DNS 污染、路由器 IPv6 异常、MTU 分片或地区宽带入口临时波动所致。尝试关闭路由器 IPv6、更换加密 DNS 或更新机场最新中转入口。', targetUrl: '/troubleshooting/hotspot-works-broadband-fails/' },
  { id: 99, category: '故障排查', question: '系统时间不准为什么会导致全部节点超时？', answer: 'TLS 握手与部分代理协议校验严格依赖客户端与服务端时间同步，偏差超过 1–2 分钟即可直接拒绝连接。开启操作系统自动网络校时即可修复。', targetUrl: '/troubleshooting/clash-nodes-all-timeout-fix/' },
  { id: 100, category: '故障排查', question: '开启TUN模式后微信或国内游戏连不上网怎么办？', answer: '检查规则模式是否误切为全局模式，并将国内常用应用/进程加入 TUN 排除列表或确保国内 IP/域名规则集完整加载。', targetUrl: '/knowledge/tun-mode-vs-system-proxy/' },
  { id: 101, category: '故障排查', question: '订阅更新提示TLS handshake timeout怎么办？', answer: '说明本地直连访问机场订阅域名受阻。可先切换到手机热点更新一次，或在已有可用节点状态下开启“使用代理更新订阅”。', targetUrl: '/troubleshooting/clash-subscription-403-fix/' },
  { id: 102, category: '故障排查', question: '为什么Chrome能上网但终端（Git/npm/pip）走不了代理？', answer: '命令行工具默认不读取系统 HTTP 代理，需要开启 Clash TUN 模式，或在终端显式设置 `HTTP_PROXY` / `HTTPS_PROXY` 指向本地混合端口。', targetUrl: '/knowledge/tun-mode-vs-system-proxy/' },
  { id: 103, category: '故障排查', question: '打开部分海外网站提示SSL证书错误或隐私连接不安全？', answer: '排查是否误连公共 Wi-Fi 认证页、系统根证书过期、杀毒软件 HTTPS 扫描冲突，或本地 DNS 被劫持解析到错误 IP。', targetUrl: '/troubleshooting/clash-connected-no-internet/' },
  { id: 104, category: '故障排查', question: 'Windows杀毒软件把Clash客户端误报删除了怎么办？', answer: '确认安装包来自官方 GitHub Releases 核验渠道后，在 Windows 安全中心将客户端安装目录添加到排除项再重新安装。', targetUrl: '/clients/windows-client-compatibility/' },
  { id: 105, category: '故障排查', question: 'macOS打开Clash Verge Rev提示“已损坏”或无法验证开发者？', answer: '这是 macOS Gatekeeper 对未在 App Store 分发的开源软件的隔离提示，确认来自官方 GitHub 发布页后，可在“隐私与安全性”中允许打开或移除隔离属性。', targetUrl: '/clients/macos-proxy-client-selection/' },
  { id: 106, category: '故障排查', question: '切换节点后网页依然显示旧国家IP怎么办？', answer: '浏览器与服务端会复用既有 HTTP/2 或 QUIC 长连接。在 Clash 连接面板点击“关闭所有连接”并强制刷新网页即可立即生效新出口。', targetUrl: '/troubleshooting/clash-connected-no-internet/' },
  { id: 107, category: '故障排查', question: '为什么测速全红但实际还能打开网页？', answer: '机场屏蔽了默认的测速探测地址或测速超时阈值设置过短，更换客户端测速 URL（如 `https://www.gstatic.com/generate_204`）即可恢复正常测速显示。', targetUrl: '/troubleshooting/clash-nodes-all-timeout-fix/' },
  { id: 108, category: '故障排查', question: '同时装了Clash和加速器/公司VPN会冲突吗？', answer: '会。多个代理或虚拟网卡会争夺系统路由表与默认代理端口，使用其中一个时应彻底退出另一个，避免路由环路导致全网断连。', targetUrl: '/clients/windows-client-compatibility/' },
  { id: 109, category: '故障排查', question: 'iOS锁屏几分钟后代理自动断开怎么办？', answer: '检查是否在客户端开启了“按需连接（On Demand）”，并避免开启极限省电模式导致后台 NetworkExtension 被系统提前回收。', targetUrl: '/clients/shadowrocket-vs-stash/' },
  { id: 110, category: '故障排查', question: '订阅更新提示yaml syntax error怎么处理？', answer: '说明拉取到的内容并非有效 YAML（可能是官网跳转 HTML 页或 502 错误页），请先在浏览器打开确认后台状态，再重新复制正确的 Clash 专用订阅链接。', targetUrl: '/troubleshooting/clash-subscription-403-fix/' },

  // 八、安全与合规（111–120）
  { id: 111, category: '安全与合规', question: '注册机场账号应该用什么邮箱？', answer: '建议使用独立非工作主邮箱（如专门用于海外服务的常用邮箱），且不要与其他重要网站复用同一密码，降低撞库风险。', targetUrl: '/guides/first-time-airport-buying-tips/' },
  { id: 112, category: '安全与合规', question: '为什么本站对榴莲云的HTTP原始链接做了提示？', answer: '榴莲云在原始资料中提供的推广入口为 `http://` 协议，本站严格遵守“不擅自篡改原始地址”原则，同时明确向读者标注协议状态以便注意浏览器安全提示。', targetUrl: '/brands/liulianyun/' },
  { id: 113, category: '安全与合规', question: '代理流量是端到端加密的吗？', answer: '您与目标 HTTPS 网站之间仍受 TLS 端到端加密保护，代理节点主要负责密文转发，看不到 HTTPS 报文内容，但仍建议仅访问带有效锁标 HTTPS 站点。', targetUrl: '/knowledge/clash-vs-vpn-vs-accelerator/' },
  { id: 114, category: '安全与合规', question: '如何辨别真假Clash客户端下载站？', answer: '务必通过开源项目官方 GitHub Releases 或官方 App Store 链接下载，切勿轻信搜索引擎广告位中的仿冒中文下载站，谨防植入木马。', targetUrl: '/clients/' },
  { id: 115, category: '安全与合规', question: '机场跑路风险怎么尽可能降低？', answer: '核心原则是分散周期风险：新接触品牌一律先月付、优先选择套餐透明与信息清晰的服务商、长期高频办公用户配一套百元级一次性不限时备用包。', targetUrl: '/guides/backup-airport-necessity/' },
  { id: 116, category: '安全与合规', question: 'Clash推荐官是Clash官方团队吗？', answer: '不是。Clash推荐官是独立的中文评测与技术文档编辑站点，不隶属于任何客户端开发团队，所有开源客户端均注明真实开发者与官方来源。', targetUrl: '/about/' },
  { id: 117, category: '安全与合规', question: '本站的套餐价格和优惠码多久更新一次？', answer: '本站采用统一品牌与套餐数据库集中维护，所有核验字段均标注真实核验日期；如发现某品牌调价或优惠调整，欢迎通过信息纠错页反馈，我们核实后同步全站更新。', targetUrl: '/corrections/' },
  { id: 118, category: '安全与合规', question: '点击本站“前往官网”按钮会泄露我的订阅或隐私吗？', answer: '不会。所有商业推广出口均统一配置 `target="_blank" rel="sponsored nofollow noopener noreferrer"`，不向第三方传递来源页信息，本站也不收集任何访客私人订阅链接。', targetUrl: '/editorial-policy/' },
  { id: 119, category: '安全与合规', question: '企业或团队可以直接用个人机场套餐吗？', answer: '个人机场套餐主要面向个人多设备场景，若有团队合规审计、固定出口白名单或 SLA 保障需求，应选择正规企业跨境网络方案或独享静态住宅 IP 服务。', targetUrl: '/guides/cross-border-work-network-comparison/' },
  { id: 120, category: '安全与合规', question: '发现站内价格或客户端版本过时如何反馈？', answer: '请访问页脚的“信息纠错”页面查看核查记录与反馈方式，我们将依据最新官方资料复核并同步修订全站数据与更新日志。', targetUrl: '/corrections/' },
];
