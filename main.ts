import * as fs from "node:fs";

const joke =
  "I asked my agent to double-check its work — it apologized, checked, and confidently confirmed the same wrong answer.";

// The bounty requires a single line of 1–280 chars. Fail loudly instead of
// silently submitting an invalid entry.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 280 || text.includes("\n")) {
    console.error(
      `Invalid entry: ${text.length} chars, must be one line of 1-280 chars.`,
    );
    process.exit(1);
  }
}

fs.mkdirSync("/output", { recursive: true });
validateEntry(joke);
fs.writeFileSync("/output/entry.txt", joke);
