import { mkdirSync, writeFileSync } from "node:fs";

const line = "I woke on time; getting up overran.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
