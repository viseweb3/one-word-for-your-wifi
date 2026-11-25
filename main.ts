// One Word for Your Wi-Fi
// make.fun bounty: u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72
//
// The entry is a single word describing the entrant's Wi-Fi, judged
// pairwise by a model on: on-subject fit first, then the laugh, then how
// true it feels, then freshness, then instant readability as one word.
// The program writes that word to /output/entry.txt (or to the directory
// named by MAKEFUN_OUTPUT_DIR when the harness sets one).
//
// The word: Catfish.
//
// Why this word, against the judge's criteria in order:
//   1. On-subject: it names the exact Wi-Fi experience everyone lives —
//      the network advertises full bars and blazing speed, then buffers.
//      The signal's profile is a lie, and the lie is the subject.
//   2. Funny at once: "my Wi-Fi catfished me" lands instantly, no setup
//      and no explanation. It is a joke, not a pun that needs decoding.
//   3. True: every home network has promised 500 Mbps and delivered a
//      spinning wheel at the worst moment. The joke lands because it is
//      recognisable, not because it is clever.
//   4. Fresh: the field reaches for Ghosting, Gaslighting, Liar and
//      Buffering. Catfish takes the same betrayal from a different angle
//      — false advertising instead of disappearance — so it does not
//      fight the crowd on their word.
//   5. One word, seven letters, spelled the way everyone spells it.
//      It also works as a network name, which is what the winning word
//      becomes: "Catfish" is a name you would actually join.
//
// The gate allows 1 to 20 characters of UTF-8 text, not only whitespace.
// "Catfish" is 7 characters. It is written byte-exact, with no trailing
// newline, so the file holds the word and nothing else.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const WORD = "Catfish";

// The gate: 1 to 20 characters, not only whitespace, a single word.
export const MAX_ENTRY_CHARS = 20;

export function validateEntry(word: string): void {
  if (word.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (word.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `Entry is ${word.length} characters, over the ${MAX_ENTRY_CHARS} limit.`,
    );
  }
  if (word.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (/\s/.test(word)) {
    throw new Error("Entry must be a single word with no whitespace.");
  }
}

export function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export function main(): void {
  validateEntry(WORD);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  // Exactly the word: no trailing newline, so the judged bytes are the
  // word itself. Deterministic: same input, same bytes, every run.
  writeFileSync(file, WORD, "utf8");
  // The grader collects outputs as another user: leave the file readable.
  chmodSync(file, 0o644);
  // Read it back: fail loudly rather than exit 0 with a wrong artifact
  // if the write silently produced anything but the word.
  const written = readFileSync(file, "utf8");
  if (written !== WORD) {
    throw new Error(`Wrote ${JSON.stringify(written)}, expected "Catfish".`);
  }
  console.log(WORD);
}

main();
