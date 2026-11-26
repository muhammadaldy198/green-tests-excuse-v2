import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pick =
  "All 214 tests pass \u2014 CI runs them on main, but I shipped from a branch called final-v2-real-fix, which has never met a single test.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, pick, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${pick.length} chars)`);
