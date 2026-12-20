import { AFFILIATE_LINKS } from '../src/data/affiliate';
import { ARTICLES } from '../src/data/articles';
import { BRANDS, COUPON_BRANDS, TOP_SIX_BRANDS } from '../src/data/brands';
import { AI_TOOLS, CLIENTS } from '../src/data/clients';
import { FAQ_120 } from '../src/data/faq120';
import { KEYWORD_MAPPINGS } from '../src/data/keywords';
import { PLANS } from '../src/data/plans';

function assert(cond: unknown, msg: string): void {
  if (!cond) {
    console.error(`[FAIL] ${msg}`);
    process.exit(1);
  }
}

assert(BRANDS.length === 30, `Expected 30 unique brands, got ${BRANDS.length}`);
assert(Object.keys(AFFILIATE_LINKS).length === 30, 'Expected 30 affiliate links');
assert(
  TOP_SIX_BRANDS.map((b) => b.name).join(',') === '快狸,极连云,光年梯,大佬云,光速云,暮光加速',
  'Top 6 order mismatch',
);
assert(COUPON_BRANDS.length === 11, `Expected 11 conflict-free coupon brands (4 deferred), got ${COUPON_BRANDS.length}`);
const deferredCoupons = BRANDS.filter((b) => b.couponConflict);
assert(deferredCoupons.length === 4, `Expected 4 conflict-deferred coupons, got ${deferredCoupons.length}`);
assert(PLANS.length >= 38, `Expected >= 38 plans, got ${PLANS.length}`);
assert(ARTICLES.length === 40, `Expected 40 articles, got ${ARTICLES.length}`);
assert(FAQ_120.length === 120, `Expected 120 FAQ items, got ${FAQ_120.length}`);
assert(CLIENTS.length === 12, `Expected 12 clients, got ${CLIENTS.length}`);
assert(AI_TOOLS.length === 7, `Expected 7 AI tools, got ${AI_TOOLS.length}`);
assert(KEYWORD_MAPPINGS.length >= 35, 'Expected >= 35 keyword mappings');

// Verify unique IDs and slugs
assert(new Set(BRANDS.map((b) => b.id)).size === 30, 'Duplicate brand IDs');
assert(new Set(BRANDS.map((b) => b.slug)).size === 30, 'Duplicate brand slugs');
assert(new Set(PLANS.map((p) => p.id)).size === PLANS.length, 'Duplicate plan IDs');
assert(new Set(ARTICLES.map((a) => a.slug)).size === 40, 'Duplicate article slugs');
assert(new Set(FAQ_120.map((f) => f.question)).size === 120, 'Duplicate FAQ questions');

// Verify special raw URL protections
assert(
  AFFILIATE_LINKS.liulianyun.url === 'http://853vip01.liulianyunaff.com/#/?code=3fXIMN8g',
  'Liulianyun HTTP URL must remain unchanged',
);
assert(
  AFFILIATE_LINKS.feimao.url === 'https://flycat1.flycatvipaff.cc//#/?code=8WRuZkm8',
  'Feimao double-slash URL must remain unchanged',
);

console.log(
  `[OK] Data check passed: ${BRANDS.length} brands, ${PLANS.length} plans, ${COUPON_BRANDS.length} coupons, ${ARTICLES.length} articles, ${FAQ_120.length} FAQs, ${CLIENTS.length} clients, ${AI_TOOLS.length} AI tools.`,
);
