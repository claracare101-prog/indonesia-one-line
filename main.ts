// A single sentence about Indonesia, delivered by this program.
// The sentence is the whole entry: the program exists only to put
// it, unchanged, where the judges look for it.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "At 3 a.m. in Indonesia, you climb a volcano in the dark to watch blue fire burn out of the earth — and the miner beside you, hauling eighty kilos of sulfur on his shoulders, asks if you want a photo.";

function characterTotal(text: string): number {
  return [...text].length;
}

function refuseUnlessValid(text: string): void {
  const total = characterTotal(text);
  if (total < 1 || total > 280) {
    console.error(`entry refused: ${total} characters, but the gate allows 1 to 280`);
    process.exit(1);
  }
  if (text.trim() !== text) {
    console.error("entry refused: whitespace at either end is not allowed");
    process.exit(1);
  }
  const survived = Buffer.from(text, "utf8").toString("utf8");
  if (survived !== text) {
    console.error("entry refused: text does not survive a UTF-8 round trip");
    process.exit(1);
  }
}

function deliver(text: string): void {
  refuseUnlessValid(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

deliver(SENTENCE);
