// The 5 A.M. Alarm Clock Text-Off — one short line, ending with a period.
//
// The clock texts first, before the sun is even up: cheerful, faintly
// smug, and quietly keeping score against the sunrise.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Good morning, it's 5:00 and the sun just texted that it's running late, " +
  "so you're the earliest thing awake — I beat it here, again.";

// Gate self-check: 1-140 characters, one line, ends with a period.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry is ${line.length} characters, outside 1-140`);
}
if (line.includes("\n") || !line.endsWith(".")) {
  throw new Error("entry must be a single line ending with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");

// Read back and confirm the file on disk is exactly the line above.
if (readFileSync(entryPath, "utf8") !== line + "\n") {
  throw new Error("entry.txt on disk does not match the intended line");
}
