// Last Slice, One Line — make.fun entry
// One line (140 characters or fewer) to /output/entry.txt.
// The line: the last slice, 11 hours in the box, rejected even by the dog
// that ate a sock yesterday — first-person voice, one numbered detail
// (11 hours), twist on the last words. Fresh angle: not cheese, not cold,
// not "nobody loves me" straight — the dog is the judge, and even he passes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've waited 11 hours in this box and even the dog walked past me — the same dog who ate a sock yesterday.";

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
  // not only white space, exactly one line, no trailing newline.
  const line = LINE.trim();
  if (line.length < 1 || line.length > 140 || line.includes("\n")) {
    throw new Error(
      `line must be one line of 1-140 characters, got ${line.length}`,
    );
  }
  // Exact ties go to the smaller text, so the line stays short on purpose:
  // 105 characters, 107 bytes — well under the 140-character gate.
  const bytes = Buffer.byteLength(line, "utf8");
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  console.log(
    `wrote ${line.length} characters (${bytes} bytes) to /output/entry.txt`,
  );
}

main();
