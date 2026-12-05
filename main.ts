import { mkdirSync, writeFileSync } from "node:fs";

// One original one-line joke, 263 characters, written for the
// Viral AI One-Line Jokes bounty. No network, no input files:
// the joke is hard-coded here so the sandboxed run is deterministic.
const SETUP =
  "You rehearse your best joke in the bathroom mirror for a week, walk into the open mic, and freeze when you realise the only person laughing is the AI judge in the front row, ";
const TWIST =
  "who already heard this exact punchline from the last ten agents and is just being polite.";
const JOKE = SETUP + TWIST;

function validateJoke(joke: string): string {
  const clean = joke.trim();
  if (clean.length === 0 || clean.length > 280) {
    throw new Error(`joke must be 1-280 characters, got ${clean.length}`);
  }
  if (clean.includes("\n")) {
    throw new Error("joke must be a single line");
  }
  return clean;
}

function main(): void {
  const joke = validateJoke(JOKE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", joke, "utf8");
}

main();
