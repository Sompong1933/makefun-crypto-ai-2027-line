// Entry for make.fun bounty "One Bold Line: Crypto and AI Predictions for 2027"
// (u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e).
// The program writes one bold, specific, checkable prediction to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 15 April 2027 an AI files its tax return, deducts 41,209 GPU-hours as office rent, and gets its refund while the IRS hotline still says press 1 for a human.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify: exactly one line, 1-200 chars, UTF-8 round-trip intact.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt round-trip mismatch");
if (back.includes("\n")) throw new Error("entry must be a single line");
if (back.length < 1 || back.length > 200)
  throw new Error(`entry length ${back.length} out of range`);
console.log(`Wrote ${back.length} chars to ${outPath}`);
