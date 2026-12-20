import { spawnSync } from 'node:child_process';
import { writeReport } from './audit-utils.mjs';

const res = spawnSync('npx', ['tsx', 'scripts/check-data.ts'], { encoding: 'utf8', shell: true });
const passed = res.status === 0;
writeReport('audit-brands.json', {
  passed,
  stdout: res.stdout?.trim() || '',
  stderr: res.stderr?.trim() || '',
});
console.log(`[AUDIT-BRANDS] ${passed ? 'PASS' : 'FAIL'} ${res.stdout?.trim() || ''}`);
if (!passed) process.exit(1);
