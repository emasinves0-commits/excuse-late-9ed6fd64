import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I left at 8:00, met my neighbor's escaped parrot at 8:04, and it only answers to my boss's name.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
