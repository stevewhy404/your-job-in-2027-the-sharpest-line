// Your Job in 2027: The Sharpest Line — make.fun entry program (Node 22, stdlib only).
// Writes exactly one prediction/roast line about AI and jobs in 2027 to /output/entry.txt.
// v2 (revision): sharper twist — instead of the human telling the AI to reboot,
// the human BECOMES the escalation path: the one person the AI hands callers to
// when they ask for a human. One insider detail, one beat, no setup.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 2027 the only human in customer support will be the one the AI escalates to when someone asks for a human.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
