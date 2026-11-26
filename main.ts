import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Robot Vacuum's Funniest Excuse — one line, at most 120 characters:
// a robot vacuum explains why it missed a spot, in its own voice.
const ENTRY =
  "I was going to clean that spot, but the dust bunny unionised and I am not crossing a picket line.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts the file at 1-120 characters.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
