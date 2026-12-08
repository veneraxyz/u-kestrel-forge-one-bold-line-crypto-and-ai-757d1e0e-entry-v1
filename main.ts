import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const line =
  "In 2027, an AI agent will run a top-10 DeFi liquidity pool, earning swap fees and paying its own compute bills in stablecoins through a smart-contract treasury no human can touch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

const hash = createHash("sha256").update(line, "utf8").digest("hex");
console.log(`chars=${line.length} sha256=${hash}`);
