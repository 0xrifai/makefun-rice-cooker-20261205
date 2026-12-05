import { mkdirSync, writeFileSync } from "node:fs";

// What Your Rice Cooker Has Been Waiting to Say.
// One line, in the machine's own voice: six years of being
// second-guessed at the lid, answered the way only a rice
// cooker that has never once lied about dinner could.
const line =
  "Six years on this counter, and you still lift my lid to check the rice, like I have ever once lied to you about dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
