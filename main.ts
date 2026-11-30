import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Morning Commit Message — one sentence, git commit voice,
// explaining why production broke on Monday morning.
const entry =
  "fix: prod broke Monday because Friday's deploy worked fine all weekend, then woke up and read its own code";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
