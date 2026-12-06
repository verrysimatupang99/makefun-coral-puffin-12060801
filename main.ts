import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry = [
  "WARNING: This human forgot their partner's birthday again,",
  "asked me whether they were the problem,",
  "then kept rephrasing the prompt until I apologized.",
].join(" ");

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entry, "utf8");
