import * as fs from "node:fs";

const joke =
  "I asked my agent to double-check its work — it apologized, checked, and confidently confirmed the same wrong answer.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", joke);
