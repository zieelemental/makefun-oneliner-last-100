import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 280 characters: exactly what the entrant would spend
// their last $100 on and why. Fully deterministic: no network, no clock,
// no randomness, no file reads outside this repository.
const line =
  "I'd spend my last $100 on a $40 tank of gas, a $25 rotisserie chicken, and a $35 bouquet for my mom, because if I'm going broke, I'm going broke with a full tank, a full belly, and a mother who knows she's loved.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
