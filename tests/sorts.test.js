import test from 'node:test'; import assert from 'node:assert/strict';
import { ALGOS, run, stats, makeData, apply } from '../src/sorts.js';
const asc = a => a.every((v, i) => i === 0 || a[i - 1] <= v);
for (const k of Object.keys(ALGOS)) {
  test(`${k} sorts shuffled`, () => assert.ok(asc(run(k, makeData('random', 40)).result)));
  test(`${k} sorts reversed and duplicates`, () => { assert.ok(asc(run(k, makeData('reversed', 25)).result)); assert.deepEqual(run(k, [3, 1, 3, 2, 1, 3]).result, [1, 1, 2, 3, 3, 3]); });
  test(`${k} replay of steps reaches sorted array`, () => { const d = makeData('random', 30, 3), { steps } = run(k, d), a = [...d]; steps.forEach(s => apply(a, s)); assert.ok(asc(a)); });
}
test('empty and single', () => { for (const k of Object.keys(ALGOS)) { assert.deepEqual(run(k, []).result, []); assert.deepEqual(run(k, [5]).result, [5]); } });
test('bubble on sorted stops early', () => assert.equal(stats(run('bubble', makeData('sorted', 20)).steps).swaps, 0));
test('insertion linear on sorted', () => assert.equal(stats(run('insertion', makeData('sorted', 50)).steps).comparisons, 49));
test('quick beats bubble on random', () => { const d = makeData('random', 100); assert.ok(stats(run('quick', d).steps).comparisons < stats(run('bubble', d).steps).comparisons); });
test('merge uses writes not swaps', () => { const s = stats(run('merge', makeData('random', 30)).steps); assert.equal(s.swaps, 0); assert.ok(s.writes > 0); });
test('makeData is a permutation and deterministic', () => { const a = makeData('random', 20), b = makeData('random', 20); assert.deepEqual(a, b); assert.deepEqual([...a].sort((x, y) => x - y), Array.from({ length: 20 }, (_, i) => i + 1)); });
test('nearly sorted differs slightly', () => { const a = makeData('nearly', 64); assert.ok(a.filter((v, i) => v !== i + 1).length <= 8 * 2 + 2); });
