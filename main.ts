// The Funniest Text Your Dog Would Send You — one line, at most 160
// characters, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks). Deterministic: no network, no
// randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "formal complaint: walk 12 min, ball thrown only 47 times, dinner 6 min late. i licked the form, so it's binding. settlement: 1 sausage or i sleep on your side";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: one line, at most 160 characters; trailing newline counts too.
  if (chars < 1 || chars + 1 > 160) throw new Error(`gate: ${chars} chars, need 1-159`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (/[\r\n]/.test(text)) throw new Error("gate: must be one line");

  // The concrete grievances and the punchline must all survive.
  const required = [
    "formal complaint:",
    "walk 12 min",
    "ball thrown only 47 times",
    "dinner 6 min late",
    "i licked the form, so it's binding",
    "settlement: 1 sausage or i sleep on your side",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
