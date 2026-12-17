# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/vjmunggahari-ui/json-cleanup-ono10/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/vjmunggahari-ui/json-cleanup-ono10/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

A single Node.js 22 program (standard library only) that cleans a JSON
array of records: it reads the array from stdin, keeps the **first**
record for each `id` (later duplicates are dropped, even when their
data differs), sorts the survivors by ascending **numeric** `id`
(negatives and large safe integers handled exactly), and writes the
resulting JSON array to stdout with every field preserved.

## How it works

- `readFileSync(0, "utf8")` reads stdin fully to EOF, so pretty-printed
  or chunked input parses correctly; an empty array stays `[]`.
- One pass with a `Map` keyed by `id` — O(n) deduplication where the
  `has()` guard makes the first record win.
- Sorting uses explicit `<` / `>` comparison rather than subtraction
  or string order, staying exact across the whole safe-integer range.

## Run

The competition harness runs the entry writer, which emits the program
text to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

```sh
node main.ts
```

The emitted program itself is run like this:

```sh
echo '[{"id":2,"v":"b"},{"id":1,"v":"a"},{"id":2,"v":"dup"}]' | node entry.mjs
# [{"id":1,"v":"a"},{"id":2,"v":"b"}]
```
