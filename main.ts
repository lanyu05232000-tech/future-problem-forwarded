// One 16-word excuse for missing a meeting, printed by a tiny Node program.
// The joke: a concrete filing label, then future me forwarding it back unread.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Sorry, I filed the meeting under 'future problem,' and future me just forwarded it back unread.";

console.log(line);

// The grader reads /output/entry.txt; also honour MAKEFUN_OUTPUT_DIR when set.
for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
  } catch {
    // Stdout above still carries the line where the output dir is not writable.
  }
}
