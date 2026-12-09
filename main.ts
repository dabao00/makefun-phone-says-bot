// The Funniest Thing Your Phone Would Say — entry for make.fun
// The joke, in the phone's own voice: the human charges it all night, ignores
// it all day, then at 3 a.m. needs it to explain an ex's Instagram — and the
// phone, down to 4% battery, has run out of respect too. Battery, screen time
// and 3 a.m. doomscrolling in one line.
// Entry length: 143 characters, single line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You charge me all night, ignore me all day, then at 3 a.m. you need me to explain your ex's Instagram. I have 4% battery and zero respect left.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
