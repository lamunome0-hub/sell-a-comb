// Sell a Comb to a Bald Man — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: the humour comes from the mismatch itself — the pitch never
// pretends the comb is for hair, and the price lands on dignity.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bald? Perfect — this comb is not for your head, it's for your beard, your eyebrows, your dog, and your dignity at $9.99: the only comb that works better with nothing to comb.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
