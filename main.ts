// One Emoji for Your Wallet Today — make.fun bounty
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// Writes exactly one emoji to /output/entry.txt: the hole.
// The wallet is not a wallet anymore — it is a hole, and every
// coin that goes in falls straight through it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1F573}\uFE0F"; // 🕳️ HOLE

// Gate guard: the entry must be exactly one emoji and nothing else.
// Reject any carriage return outright, and require the raw UTF-8
// payload to be the emoji's bytes only (7 bytes: U+1F573 + VS16).
if (EMOJI.includes("\r") || Buffer.byteLength(EMOJI, "utf8") !== 7) {
  throw new Error("entry is not exactly one emoji");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
