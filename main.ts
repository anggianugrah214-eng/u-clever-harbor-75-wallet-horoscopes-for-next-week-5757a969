// Wallet Horoscopes for Next Week — make.fun bounty entry.
// Writes one line (at most 20 words) forecasting next week for a crypto
// wallet, in horoscope form, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Next week, your wallet's stars align: the coin you sold moons, the one you kept starts a podcast on patience.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
