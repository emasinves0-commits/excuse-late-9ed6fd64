import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I sent you \"I'm 5 min away\" at 9:55, you replied \"K\", so I waited until 10:00 to prove I wasn't lying.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
