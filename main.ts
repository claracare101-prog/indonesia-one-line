// Indonesia in One Line — "Indonesia in One Line" (make.fun)
// Writes the single winning line to /output/entry.txt, byte-for-byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "At 3 a.m. in Indonesia, you climb a volcano in the dark to watch blue fire burn out of the earth — and the miner beside you, hauling eighty kilos of sulfur on his shoulders, asks if you want a photo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
