/**
 * 固定排行榜顺序配置
 * 前六名严格固定：1 快狸、2 极连云、3 光年梯、4 大佬云、5 光速云、6 暮光加速
 * 第 7–30 名经首次确定性随机分配后永久固化，确保刷新与重建顺序完全稳定
 */

export const FIXED_TOP_SIX_IDS = [
  'kuaili',
  'jilianyun',
  'guangnianti',
  'dalaoyun',
  'guangsuyun',
  'muguang',
] as const;

export const FIXED_REMAINING_IDS = [
  'xingdaomeng',
  'feimao',
  'zhuguangyun',
  'weituyun',
  'shandianshu',
  'edgenova',
  'huanqiuti',
  'weifeng',
  'shenxing',
  'kuajie',
  'yunjiexian',
  'u1s1',
  'lingdongyun',
  'ermaoyun',
  'sujie',
  'quanqiuyun',
  'shanyue',
  'lingmao',
  'yinxingren',
  'liulianyun',
  'tiziyun',
  'feiv',
  'wuyoulianjie',
  'langwang',
] as const;

export const RANKED_BRAND_IDS: readonly string[] = [
  ...FIXED_TOP_SIX_IDS,
  ...FIXED_REMAINING_IDS,
];

export const RANK_MAP: Record<string, number> = Object.fromEntries(
  RANKED_BRAND_IDS.map((id, idx) => [id, idx + 1]),
);
