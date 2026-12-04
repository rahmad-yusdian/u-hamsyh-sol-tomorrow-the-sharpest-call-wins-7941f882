// Entry for make.fun's "SOL Tomorrow: The Sharpest Call Wins" bounty.
// This program writes one original short SOL price call for tomorrow to
// /output/entry.txt: a concrete target, the market thesis behind it, and
// a checkable invalidation level. The output is deterministic: the same
// call is written on every run.
//
// The call is grounded in live market data from 2026-12-04: SOL traded
// near $66-67 after bouncing off the Dec 3 low of $62.35, down ~25% over
// 30 days, with the Dec 4 high at $69.90 and the Dec 3 high at $71.53.
// Target $69 sits just under that resistance; invalidation $62 sits just
// under the Dec 3 low, so the call is checkable either way.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL = `SOL lands at $69 tomorrow: an oversold bounce off the Dec 3 low of $62.35, buyers defending $62-65 while the market digests a 25% 30-day drop toward the $69.90-71.50 resistance; invalidated by a daily close below $62.`;

if (CALL.length < 1 || CALL.length > 1000 || CALL.trim().length === 0) {
  throw new Error(
    `Call must be between 1 and 1000 characters, got ${CALL.length}.`,
  );
}

// A sharp call needs all three parts: a concrete target, a thesis, and
// a checkable invalidation level. Fail loudly if any part is missing.
for (const part of ["$69", "bounce", "invalidated"]) {
  if (!CALL.includes(part)) {
    throw new Error(`Call is missing required part: ${part}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), CALL, "utf8");
console.log(`Wrote entry.txt (${Buffer.byteLength(CALL, "utf8")} characters).`);
