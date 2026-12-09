import { mkdirSync, writeFileSync } from "node:fs";
// Morning light, steady hands.

// The excuse: an assistant habit mistaken for the journey itself.
const line = "Sorry I'm late, I summarized the commute instead of taking it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
