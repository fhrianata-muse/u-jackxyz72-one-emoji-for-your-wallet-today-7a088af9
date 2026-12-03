// run230 — One Emoji for Your Wallet Today.
// The wallet is dead. One skull says it: no money left, no pulse,
// no explanation needed. The program below carries exactly that one
// emoji and puts it, alone, into /output/entry.txt.
//
// Competition gate (sealed scorer): /output/entry.txt must be UTF-8
// text of 1 to 280 characters and not only whitespace. The judge
// additionally requires exactly one emoji and nothing else, so this
// program refuses to write anything that is not a single emoji
// code point. No network, no file reads, no arguments.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "💀";
const OUT_DIR = "/output";
const OUT_FILE = OUT_DIR + "/entry.txt";

function die(reason: string): never {
  console.error("entry rejected: " + reason);
  process.exit(1);
}

function main(): void {
  const points = [...EMOJI];
  if (points.length !== 1) die("entry must be exactly one grapheme");
  const code = EMOJI.codePointAt(0) as number;
  const looksLikeEmoji =
    (code >= 0x1f000 && code <= 0x1faff) ||
    (code >= 0x2600 && code <= 0x27bf);
  if (!looksLikeEmoji) die("entry must be an emoji");
  if (EMOJI.trim() !== EMOJI) die("entry must not contain whitespace");
  // Skull: U+1F480, one code point, four UTF-8 bytes. Small enough that
  // the byte-size tie-break never hurts us, and there is no second
  // emoji, letter, or digit hiding in the text.
  const bytes = new TextEncoder().encode(EMOJI).length;
  if (bytes !== 4) die("unexpected byte length for the skull emoji");
  if (EMOJI.length < 1 || EMOJI.length > 280) die("entry outside the 1-280 character gate");
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, EMOJI, "utf8");
}

main();
