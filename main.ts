import { mkdirSync, writeFileSync } from "node:fs";

// Exactly one emoji that shows what my wallet looks like today.
const line = "💀";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
