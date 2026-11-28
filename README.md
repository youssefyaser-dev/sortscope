# sortscope

Pick an algorithm and a kind of data, then watch the bars get sorted while the counters tick. Step one operation at a time, or let it run.

![Light theme, quick sort mid run](docs/screenshots/quick.png)
![Dark theme, heap sort](docs/screenshots/heap-dark.png)

## Notes

- Seven algorithms: bubble, insertion, selection, shell, quick, merge, heap.
- Each one is a generator in `src/sorts.js` that sorts an array in place and yields `cmp`, `swap` or `set` steps. The UI only replays steps, so the same code is tested without a browser: every algorithm is checked on random, reversed, duplicate, empty and single-item input, and a replay of its steps must reach the sorted array.
- Data kinds: random, reversed, nearly sorted, sorted. Random data uses a seeded generator in tests.
- No dependencies, no build step.

## Run

```
npm start      # http://localhost:8832
npm test       # 28 tests, node:test
```

MIT licensed.
