import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The judged artifact: a Node.js 22 program (standard library only) that
// reads a JSON array of objects from stdin, keeps the first record for
// each id, sorts survivors by ascending numeric id, and writes the
// resulting JSON array to stdout with every field preserved.
const entry = `// JSON Cleanup: first record per id wins, then sort by numeric id.
// JSON array of objects in on stdin, cleaned JSON array out on
// stdout. Node.js 22, standard library only.
import { readFileSync } from "node:fs";

// fd 0 read to EOF (pretty/chunked input parses whole); [] stays [].
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass O(n): Map keyed by id; the has() guard keeps the FIRST
// record per id, dropping later duplicates even if their data
// differs. Records stored whole, so every field is preserved.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ascending NUMERIC sort, never lexicographic; explicit </> (not
// a.id - b.id) stays exact for negatives and large safe integers.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned));
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (!existsSync(outputDir)) mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
