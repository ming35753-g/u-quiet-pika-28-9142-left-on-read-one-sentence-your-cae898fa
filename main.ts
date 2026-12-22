// Left on Read, One Sentence: Your Funniest Excuse
// Writes the single-sentence entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I read it, laughed out loud to an empty room, wrote a perfect reply in my head, and genuinely believed my thumbs had sent it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
