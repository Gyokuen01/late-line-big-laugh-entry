// Late Line, Big Laugh — make.fun entry.
//
// Writes a single short line of text: the funniest excuse for being
// late to work. The line is written verbatim to /output/entry.txt
// (or to $OUTPUT_PATH when set, for local testing).
//
// The joke: a driver gets pulled over for speeding *to* work, so the
// very effort to be on time is what made them late. One sentence,
// one twist, no setup the judge has to unpack. The line is kept
// inside the competition gate of 1 to 140 characters, and it is
// written with no trailing newline so the file holds exactly the
// line the judge will read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I got pulled over for speeding to work, which means I was late because I tried too hard to be on time.";

// The gate allows 1 to 140 characters; refuse to write anything
// outside it rather than ship an entry that can never be judged.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Entry line is ${LINE.length} characters, outside the 1-140 gate.`);
}
if (LINE.trim().length === 0) {
  throw new Error("Entry line must not be only white space.");
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${out}`);
