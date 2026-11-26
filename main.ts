// Make the AI Judge Feel Nostalgic: A Childhood Memory
//
// One deterministic sentence about a childhood memory, written to
// /output/entry.txt. Node 22+, standard library only — no network, no
// randomness, no secrets, no model calls. The sealed scorer only accepts
// UTF-8 text of 1 to 280 characters, not only whitespace, so the guards
// below enforce exactly that before anything is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;
const OUTPUT_FILE = "entry.txt";

// Grandma's kitchen at dusk — the smell of rice and warm crackers, and a
// grandmother who pretended not to notice the small hand stealing them off
// the tray.
const LINE =
  "Grandma's kitchen at dusk, rice steaming on the stove, and me on a stool stealing warm crackers off the tray while she pretended not to see — I can still smell that evening.";

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty or whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
}

function main(): void {
  checkLine(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE), LINE, "utf8");
}

main();
