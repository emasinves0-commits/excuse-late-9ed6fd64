import { writeFileSync } from "node:fs";

// The funniest excuse for being late: a stranger, forty dollars,
// and a debt that is suddenly the listener's problem.
const entry =
  "I'm at 4th and Main with a man named Gary who claims you owe him $40; he won't let me cross until you Venmo him, so this delay is on you.";

if (entry.length > 200) throw new Error("entry too long");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
writeFileSync(outDir + "/entry.txt", entry + "\n");
console.log(entry);
