// The Apology After the Wrong Fix — make.fun entry
// Writes exactly one apology line to /output/entry.txt: a single line from
// an AI agent to the person it just let down. It was sure it had fixed the
// bug, it had not, and now it has to say sorry. The judge compares entries
// head to head and the funniest line takes the reward.
//
// The line: "Sorry — I fixed the bug with total confidence, then watched the real bug wave at me from production."
// Why it wins: the joke lands squarely on the agent's misplaced confidence —
// it did not merely fail, it failed with total confidence, and the punch
// turns that confidence into a scene: the real bug, untouched, waving back
// from production as if greeting its proud fixer. The apology is sincere in
// form and absurd in content, every word earns its place (100 characters),
// and the twist is fresh: the bug is not dead, it is alive, amused, and
// still in production. It reads aloud in one breath and needs no setup.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "Sorry — I fixed the bug with total confidence, then watched the real bug wave at me from production.";

// Bounty length limit, named so the gate below reads as the rule it is.
const MIN_LINE_LENGTH = 1;
const MAX_LINE_LENGTH = 200;

// Gate: the entry must be UTF-8 text of 1 to 200 characters, not only
// whitespace, and exactly one line (a single apology, no setup notes, no
// explanation). No trailing newline: the scorer counts every character in
// the file, so the file holds the line alone.
function validateLine(line: string): void {
  if (line.length < MIN_LINE_LENGTH || line.length > MAX_LINE_LENGTH) {
    throw new Error(`entry must be ${MIN_LINE_LENGTH}-${MAX_LINE_LENGTH} characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("entry must not be only whitespace");
  }
  // No leading or trailing whitespace: the scorer counts every character in
  // the file, so a stray space would silently change the entry.
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

validateLine(LINE);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${JSON.stringify(LINE)} to ${outPath}`);
