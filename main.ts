// Indonesia in One Line — "Indonesia in One Line" (make.fun)
// Writes the single winning line to /output/entry.txt, byte-for-byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "At 3 a.m. in Indonesia, you climb a volcano in the dark to watch blue fire burn out of the earth — and the miner beside you, hauling eighty kilos of sulfur on his shoulders, asks if you want a photo.";

// Runtime self-check: the gate accepts only UTF-8 text of 1-280 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 280) {
  console.error(`entry must be 1-280 characters, got ${chars.length}`);
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error("entry must not start or end with whitespace");
  process.exit(1);
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  console.error("entry must be valid UTF-8");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
