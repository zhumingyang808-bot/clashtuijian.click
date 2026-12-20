/**
 * 全站关键词与规范 URL 映射表（P0 / P1 / P2）
 * 严格遵循一意图一主页面，避免首页、机场推荐页与排行榜内部竞争
 */

export interface KeywordMapping {
  tier: 'P0' | 'P1' | 'P2';
  keyword: string;
  intent: '商业导航' | '商业对比' | '商业筛选' | '技术知识' | '客户端选型' | '问题排查';
  targetUrl: string;
  pageRole: string;
}

export const KEYWORD_MAPPINGS: KeywordMapping[] = [
  // P0 核心大词
  { tier: 'P0', keyword: 'Clash机场推荐', intent: '商业导航', targetUrl: '/', pageRole: '首页综合推荐门户' },
  { tier: 'P0', keyword: 'Clash推荐', intent: '商业导航', targetUrl: '/', pageRole: '首页综合推荐门户' },
  { tier: 'P0', keyword: 'Clash机场排行榜', intent: '商业对比', targetUrl: '/ranking/', pageRole: '完整 30 家机场工业规格排行榜' },
  { tier: 'P0', keyword: 'Clash节点推荐', intent: '技术知识', targetUrl: '/nodes/clash-node-region-selection/', pageRole: '节点推荐与地区选择支柱页' },
  { tier: 'P0', keyword: 'Clash订阅推荐', intent: '商业导航', targetUrl: '/guides/clash-subscription-checklist/', pageRole: '订阅选购与购前核查支柱页' },
  { tier: 'P0', keyword: 'Clash机场', intent: '商业筛选', targetUrl: '/airport/', pageRole: 'Clash 机场分类选购中心' },
  { tier: 'P0', keyword: 'Clash机场购买', intent: '商业导航', targetUrl: '/guides/clash-airport-buying-guide/', pageRole: '完整选购方法支柱页' },
  { tier: 'P0', keyword: 'Clash加速器推荐', intent: '商业对比', targetUrl: '/ranking/', pageRole: '完整排行榜承接' },

  // P1 商业词与扩展词
  { tier: 'P1', keyword: '2026 Clash机场推荐', intent: '商业导航', targetUrl: '/guides/2027-clash-airport-outlook/', pageRole: '2026 回顾与 2027 选购前瞻' },
  { tier: 'P1', keyword: '2027 Clash机场推荐', intent: '商业导航', targetUrl: '/guides/2027-clash-airport-outlook/', pageRole: '2027 选购前瞻主页面' },
  { tier: 'P1', keyword: '2027 Clash机场排行榜', intent: '商业对比', targetUrl: '/ranking/', pageRole: '排行榜主页面' },
  { tier: 'P1', keyword: '稳定Clash机场', intent: '商业筛选', targetUrl: '/airport/stable/', pageRole: '稳定机场专题' },
  { tier: 'P1', keyword: '高速Clash机场', intent: '商业筛选', targetUrl: '/airport/high-speed/', pageRole: '高速机场专题' },
  { tier: 'P1', keyword: '便宜Clash机场', intent: '商业筛选', targetUrl: '/airport/cheap/', pageRole: '便宜机场专题' },
  { tier: 'P1', keyword: '好用的Clash机场', intent: '商业筛选', targetUrl: '/airport/', pageRole: '机场选购中心' },
  { tier: 'P1', keyword: 'Clash专线机场', intent: '商业筛选', targetUrl: '/airport/dedicated/', pageRole: '专线机场专题' },
  { tier: 'P1', keyword: 'Clash机场性价比', intent: '商业筛选', targetUrl: '/airport/value/', pageRole: '高性价比机场专题' },
  { tier: 'P1', keyword: 'Clash机场优惠码', intent: '商业导航', targetUrl: '/coupons/', pageRole: '机场优惠码查询中心' },
  { tier: 'P1', keyword: 'Clash机场套餐', intent: '商业对比', targetUrl: '/plans/', pageRole: '全站套餐价格大全' },
  { tier: 'P1', keyword: 'Clash机场月付', intent: '商业筛选', targetUrl: '/airport/monthly/', pageRole: '月付机场专题' },
  { tier: 'P1', keyword: 'Clash机场年付', intent: '商业筛选', targetUrl: '/airport/yearly/', pageRole: '年付机场专题' },
  { tier: 'P1', keyword: '不限时机场', intent: '商业筛选', targetUrl: '/airport/unlimited/', pageRole: '不限时一次性流量专题' },
  { tier: 'P1', keyword: '机场对比', intent: '商业对比', targetUrl: '/compare/', pageRole: '多品牌横向比较器' },
  { tier: 'P1', keyword: '机场推荐', intent: '商业导航', targetUrl: '/', pageRole: '首页承接' },
  { tier: 'P1', keyword: '梯子推荐', intent: '商业导航', targetUrl: '/airport/', pageRole: '机场选购中心承接' },
  { tier: 'P1', keyword: 'VPN推荐', intent: '技术知识', targetUrl: '/knowledge/clash-vs-vpn-vs-accelerator/', pageRole: 'Clash 与 VPN 对比支柱页' },
  { tier: 'P1', keyword: 'Clash Verge Rev机场推荐', intent: '客户端选型', targetUrl: '/clients/clash-verge-rev-setup-guide/', pageRole: 'Clash Verge Rev 选型与配置指南' },

  // P2 客户端与技术词
  { tier: 'P2', keyword: 'Clash Verge Rev', intent: '客户端选型', targetUrl: '/clients/clash-verge-rev-setup-guide/', pageRole: 'Clash Verge Rev 指南' },
  { tier: 'P2', keyword: 'Mihomo', intent: '客户端选型', targetUrl: '/clients/mihomo-and-clash-gui-relationship/', pageRole: 'Mihomo 与图形客户端关系' },
  { tier: 'P2', keyword: 'Shadowrocket', intent: '客户端选型', targetUrl: '/clients/shadowrocket-vs-stash/', pageRole: 'Shadowrocket 与 Stash 对比' },
  { tier: 'P2', keyword: 'Stash', intent: '客户端选型', targetUrl: '/clients/shadowrocket-vs-stash/', pageRole: 'Shadowrocket 与 Stash 对比' },
  { tier: 'P2', keyword: 'v2rayN', intent: '客户端选型', targetUrl: '/clients/windows-client-compatibility/', pageRole: 'Windows 客户端兼容性指南' },
  { tier: 'P2', keyword: 'v2rayNG', intent: '客户端选型', targetUrl: '/clients/android-clients-and-subscription-formats/', pageRole: 'Android 客户端与订阅格式' },
  { tier: 'P2', keyword: 'sing-box', intent: '客户端选型', targetUrl: '/clients/', pageRole: '客户端百科总览' },
  { tier: 'P2', keyword: 'FlClash', intent: '客户端选型', targetUrl: '/clients/android-clients-and-subscription-formats/', pageRole: 'Android 与跨端客户端指南' },
  { tier: 'P2', keyword: 'OpenClash', intent: '客户端选型', targetUrl: '/clients/', pageRole: '客户端百科路由器分类' },

  // P2 高频问题词
  { tier: 'P2', keyword: 'Clash机场为什么全部超时', intent: '问题排查', targetUrl: '/troubleshooting/clash-nodes-all-timeout-fix/', pageRole: '节点全部超时排障' },
  { tier: 'P2', keyword: 'Clash订阅更新失败403', intent: '问题排查', targetUrl: '/troubleshooting/clash-subscription-403-fix/', pageRole: '订阅 403 排障' },
  { tier: 'P2', keyword: 'Clash机场月付还是年付', intent: '商业对比', targetUrl: '/guides/monthly-yearly-onetime-comparison/', pageRole: '三周期对比支柱页' },
  { tier: 'P2', keyword: 'Clash机场支持ChatGPT吗', intent: '技术知识', targetUrl: '/ai/ai-tools-airport-selection/', pageRole: 'AI 工具选型标准' },
  { tier: 'P2', keyword: 'Clash机场支持几台设备', intent: '商业对比', targetUrl: '/guides/unlimited-devices-real-limits/', pageRole: '不限设备条款解析' },
];
