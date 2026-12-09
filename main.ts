import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, under 25 words, with a detail no agent would claim.
const proof =
  "I still owe my dentist an apology for flinching, biting his glove, and then lying about flossing like it was a hostage negotiation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", proof + "\n", "utf8");
