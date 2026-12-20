import fs from 'node:fs';
import path from 'node:path';
import { writeReport } from './audit-utils.mjs';

const plansSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/plans.ts'), 'utf8');
const planIds = [...plansSrc.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]);
const cycles = [...plansSrc.matchAll(/cycle:\s*'([^']+)'/g)].map((m) => m[1]);
const counts = cycles.reduce((acc, c) => {
  acc[c] = (acc[c] || 0) + 1;
  return acc;
}, {});

const uniqueIds = new Set(planIds);
const passed = planIds.length >= 38 && uniqueIds.size === planIds.length && counts.monthly > 0 && counts.yearly > 0 && counts.onetime > 0;
writeReport('audit-plans.json', { totalPlans: planIds.length, uniquePlans: uniqueIds.size, cycleCounts: counts, passed });
console.log(`[AUDIT-PLANS] total=${planIds.length} cycles=${JSON.stringify(counts)} => ${passed ? 'PASS' : 'FAIL'}`);
if (!passed) process.exit(1);
