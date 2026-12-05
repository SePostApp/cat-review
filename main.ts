import { mkdirSync, writeFileSync } from "node:fs";

// Cat review entry: one line, 78 chars (gate: 1-120).
// Review format (five stars / one star) with a concrete detail — the warm
// laptop — and the turn: the human keeps typing on the cat's heater.
const REVIEW =
  "Five stars for the warm laptop, one star for the human who keeps typing on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
