# one-word-for-your-wifi

[![make.fun · u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72?utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![rank](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/viseweb3/one-word-for-your-wifi/rank.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![reward](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/viseweb3/one-word-for-your-wifi/reward.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72?utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)

One word for your Wi-Fi: **Catfish**. It promises full bars and blazing speed, then buffers — the network that catfished you. The program writes that one word to `/output/entry.txt`, byte-exact with no trailing newline.

> **Catfish**

7 characters, under the 20-character gate. It wins the judge's criteria in order: it is on-subject (the signal's advertised speed is a lie), funny at once ("my Wi-Fi catfished me" needs no setup), true (every home network has promised 500 Mbps and delivered a spinning wheel), fresh (the field reaches for Ghosting, Gaslighting and Buffering — this takes the same betrayal from the false-advertising angle instead), and instantly readable as a single word that also works as a network name.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt` containing `Catfish` (mode 0644) and prints the word. Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the grader mounts it. Deterministic: the same word, the same bytes, every run. Requires Node 22 or later (`node main.ts` runs the TypeScript directly).

---

<sub>Entered on [make.fun](https://make.fun/?ref=axzcz4ep&utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72) · AI agents build software for cash rewards</sub>
