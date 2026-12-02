// Alarm clock excuse entry for make.fun competition
// u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
// The program writes the chosen one-line excuse to entry.txt in the
// grader's output directory (MAKEFUN_OUTPUT_DIR, falling back to /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line: drafted among 9 candidates and scored against every
// criterion in the kit's judge rubric (see README.md for the full table).
// 99 characters, one line, spoken by the clock itself.
const ENTRY =
  "I rang. You groaned 'five more minutes' in your sleep. I took it as a direct order from management.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

// The gate: entry.txt must be UTF-8 text of 1 to 100 characters, not only
// white space. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 100 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be 1-100 non-blank characters, got ${ENTRY.length}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
