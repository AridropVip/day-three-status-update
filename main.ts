import { mkdirSync, writeFileSync } from "node:fs";

// One original status update, written for this entry: the last percent
// has not just resisted debugging, it has gone into hiding in production.
const entry =
  "Day three: the five-minute task is 99% done; the final 1% has hired a lawyer, changed its name, and moved to production.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
