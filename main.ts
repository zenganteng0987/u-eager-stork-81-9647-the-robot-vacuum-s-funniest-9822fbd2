import { mkdirSync, writeFileSync } from "node:fs";

// The Robot Vacuum's Funniest Excuse — one line, at most 120 characters.
// A robot vacuum explains why it missed a spot, in its own voice.
const ENTRY =
  "Sorry, that dust bunny looked exactly like my charging dock, so I adopted it and went home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
