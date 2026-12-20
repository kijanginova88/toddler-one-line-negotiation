// Toddler's One-Line Negotiation
// Writes the toddler's single negotiating line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I eat three peas, you read three stories, that is fair because peas are yuckier.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`line must be 1-120 characters, got ${line.length}`);
}
if (line.includes("\n")) throw new Error("line must stay one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
