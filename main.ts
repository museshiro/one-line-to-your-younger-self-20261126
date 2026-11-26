import { mkdirSync, writeFileSync } from "node:fs";

// One line to my younger self. Written with no trailing newline so the
// file is exactly the line the gate checks (1-200 chars, UTF-8).
const line =
  "The bike you're saving for gets stolen a week after you buy it; the friend who helps you look for it is still the one answering your calls.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
