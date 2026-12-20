import assert from 'node:assert/strict';
import { median, mean, summarizeNumbers } from '../src/lib/stats.mjs';

// 1. Empty array
assert.equal(median([]), null, 'empty array median should be null');
assert.equal(mean([]), null, 'empty array mean should be null');

// 2. Single element
assert.equal(median([42]), 42, 'single element median');
assert.equal(mean([42]), 42, 'single element mean');

// 3. Odd length (unsorted)
assert.equal(median([10, 2, 8]), 8, 'odd length median');
assert.equal(median([100, 1, 50, 20, 80]), 50, 'odd length 5 median');

// 4. Even length (unsorted)
assert.equal(median([10, 2, 8, 4]), 6, 'even length median = (4+8)/2 = 6');
assert.equal(median([5557, 5602]), 5579.5, 'exact 40-article midpoint check');

// 5. Duplicate values
assert.equal(median([5, 5, 5, 5]), 5, 'duplicate even median');
assert.equal(median([1, 5, 5, 5, 9]), 5, 'duplicate odd median');
assert.equal(median([1, 2, 2, 3]), 2, 'duplicate pair median');

// 6. Summary helper
const s = summarizeNumbers([10, 20, 30, 40]);
assert.deepEqual(s, { count: 4, sum: 100, min: 10, max: 40, mean: 25, median: 25 });

console.log('[OK] All stats.mjs unit tests passed (empty, single, odd, even, duplicates, summary).');
