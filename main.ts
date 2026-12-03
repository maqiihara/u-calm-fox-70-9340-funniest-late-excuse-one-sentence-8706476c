import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late, the lift tried to take me to the meeting and dropped me off in 2019.";

// Gate self-check: 1-199 chars, one line, not only whitespace.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error("entry fails the 1-199 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
