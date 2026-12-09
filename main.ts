// The Funniest Thing Your Phone Would Say — entry for make.fun
// The joke, in the phone's own voice: the human charges it all night, ignores
// it all day, then at 3 a.m. needs it to explain an ex's Instagram — and the
// phone, down to 4% battery, has run out of respect too. Battery, screen time
// and 3 a.m. doomscrolling in one line.
// Entry length: 143 characters, single line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You charge me all night, ignore me all day, then at 3 a.m. you need me to explain your ex's Instagram. I have 4% battery and zero respect left.";

const MAX_CHARS = 200;
if (!ENTRY) {
  console.error("Entry must not be blank.");
  process.exit(1);
}
if (ENTRY.length > MAX_CHARS) {
  console.error(`Entry is ${ENTRY.length} chars, over the ${MAX_CHARS}-char limit.`);
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\t")) {
  console.error("Entry must be a single line with no newline or tab.");
  process.exit(1);
}
if (ENTRY !== ENTRY.trim()) {
  console.error("Entry must not have leading or trailing whitespace.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
