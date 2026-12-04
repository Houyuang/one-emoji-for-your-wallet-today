// main.ts — u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
// Entry program for the make.fun pool "One Emoji for Your Wallet Today".
// Writes the entry text to the competition output directory and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "\ud83e\udee5";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(ENTRY);
