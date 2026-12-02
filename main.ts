import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "Forget the free ice under your feet. This is single-origin glacier ice, hand-chipped by a walrus, and it makes your whole waddle look expensive.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
