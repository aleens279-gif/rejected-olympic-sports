// Rejected Olympic Sports — writes one line to /output/entry.txt
// Gate: 200 chars max, one line, no trailing newline.
// Verified locally: 137 chars, 1 line, no trailing newline.
// The sport sounds like a real broadcast event — a team collision,
// judges, a disqualification — until the reason for it lands the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Local runs point MAKEFUN_OUTPUT_DIR at a scratch dir; the grader
// leaves it unset, so the entry lands in /output as the rules require.

const PARTS = [
  "Competitive Apologizing: four athletes",
  "say sorry for the same",
  "collision until the judges",
  "disqualify all of them",
  "for excessive",
  "politeness.",
];

const LINE = PARTS.join(" ");

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
