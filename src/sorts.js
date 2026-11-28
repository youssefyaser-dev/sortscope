// Each algorithm is a generator over an array it mutates in place.
// It yields {t:'cmp', i, j} for a comparison, {t:'swap', i, j} for a swap and {t:'set', i, v} for a write.
export function* bubble(a) { for (let n = a.length; n > 1; n--) { let sw = false; for (let i = 0; i < n - 1; i++) { yield { t: 'cmp', i, j: i + 1 }; if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; yield { t: 'swap', i, j: i + 1 }; sw = true; } } if (!sw) return; } }
export function* insertion(a) { for (let i = 1; i < a.length; i++) { let j = i; while (j > 0) { yield { t: 'cmp', i: j - 1, j }; if (a[j - 1] > a[j]) { [a[j - 1], a[j]] = [a[j], a[j - 1]]; yield { t: 'swap', i: j - 1, j }; j--; } else break; } } }
export function* selection(a) { for (let i = 0; i < a.length - 1; i++) { let m = i; for (let j = i + 1; j < a.length; j++) { yield { t: 'cmp', i: m, j }; if (a[j] < a[m]) m = j; } if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; yield { t: 'swap', i, j: m }; } } }
export function* shell(a) { for (let gap = a.length >> 1; gap > 0; gap >>= 1) for (let i = gap; i < a.length; i++) { let j = i; while (j >= gap) { yield { t: 'cmp', i: j - gap, j }; if (a[j - gap] > a[j]) { [a[j - gap], a[j]] = [a[j], a[j - gap]]; yield { t: 'swap', i: j - gap, j }; j -= gap; } else break; } } }
export function* quick(a, lo = 0, hi = a.length - 1) {
  if (lo >= hi) return; const p = a[hi]; let s = lo;
  for (let i = lo; i < hi; i++) { yield { t: 'cmp', i, j: hi }; if (a[i] < p) { if (i !== s) { [a[i], a[s]] = [a[s], a[i]]; yield { t: 'swap', i, j: s }; } s++; } }
  if (s !== hi) { [a[s], a[hi]] = [a[hi], a[s]]; yield { t: 'swap', i: s, j: hi }; }
  yield* quick(a, lo, s - 1); yield* quick(a, s + 1, hi);
}
export function* merge(a, lo = 0, hi = a.length - 1) {
  if (lo >= hi) return; const mid = (lo + hi) >> 1; yield* merge(a, lo, mid); yield* merge(a, mid + 1, hi);
  const L = a.slice(lo, mid + 1), R = a.slice(mid + 1, hi + 1); let i = 0, j = 0, k = lo;
  while (i < L.length && j < R.length) { yield { t: 'cmp', i: lo + i, j: mid + 1 + j }; const v = L[i] <= R[j] ? L[i++] : R[j++]; a[k] = v; yield { t: 'set', i: k, v }; k++; }
  while (i < L.length) { a[k] = L[i++]; yield { t: 'set', i: k, v: a[k] }; k++; }
  while (j < R.length) { a[k] = R[j++]; yield { t: 'set', i: k, v: a[k] }; k++; }
}
export function* heap(a) {
  const n = a.length;
  function* down(i, size) { for (;;) { let m = i; const l = 2 * i + 1, r = l + 1; if (l < size) { yield { t: 'cmp', i: m, j: l }; if (a[l] > a[m]) m = l; } if (r < size) { yield { t: 'cmp', i: m, j: r }; if (a[r] > a[m]) m = r; } if (m === i) return; [a[i], a[m]] = [a[m], a[i]]; yield { t: 'swap', i, j: m }; i = m; } }
  for (let i = (n >> 1) - 1; i >= 0; i--) yield* down(i, n);
  for (let e = n - 1; e > 0; e--) { [a[0], a[e]] = [a[e], a[0]]; yield { t: 'swap', i: 0, j: e }; yield* down(0, e); }
}
export const ALGOS = { bubble: { name: 'Bubble', fn: bubble, big: 'O(n²)' }, insertion: { name: 'Insertion', fn: insertion, big: 'O(n²)' }, selection: { name: 'Selection', fn: selection, big: 'O(n²)' }, shell: { name: 'Shell', fn: shell, big: 'O(n log² n)' }, quick: { name: 'Quick', fn: quick, big: 'O(n log n)' }, merge: { name: 'Merge', fn: merge, big: 'O(n log n)' }, heap: { name: 'Heap', fn: heap, big: 'O(n log n)' } };
export function run(name, data) { const a = [...data], steps = []; for (const s of ALGOS[name].fn(a)) steps.push(s); return { result: a, steps }; }
export function stats(steps) { return { comparisons: steps.filter(s => s.t === 'cmp').length, swaps: steps.filter(s => s.t === 'swap').length, writes: steps.filter(s => s.t === 'set').length }; }
export function makeData(kind, n, seed = 7) {
  let s = seed >>> 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const base = Array.from({ length: n }, (_, i) => i + 1);
  if (kind === 'sorted') return base; if (kind === 'reversed') return base.reverse();
  if (kind === 'nearly') { for (let k = 0; k < Math.max(1, n >> 4); k++) { const i = Math.floor(rnd() * n), j = Math.floor(rnd() * n);[base[i], base[j]] = [base[j], base[i]]; } return base; }
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [base[i], base[j]] = [base[j], base[i]]; } return base;
}
export function apply(arr, step) { if (step.t === 'swap') [arr[step.i], arr[step.j]] = [arr[step.j], arr[step.i]]; else if (step.t === 'set') arr[step.i] = step.v; return arr; }
