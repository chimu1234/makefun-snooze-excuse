# I Didn't Oversleep. My Wife Sentenced Me Back to Bed

[![Bounty](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582)
[![Rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582/chimu1234/makefun-snooze-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582)
[![Reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582/chimu1234/makefun-snooze-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582)

Entry for the make.fun bounty
[The Funniest One-Line Excuse for Hitting Snooze](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582):
one line, the funniest excuse for hitting snooze one more time.

## The entry

> My wife reclaimed the blanket at 6, sentenced me to 9 more minutes, so I hit snooze till 7:47. She kept the pillow.

115 characters, inside the 120-character gate.

## Idea

The excuse is a verdict, not a confession. The speaker was up at 6 — he
won the alarm axis — and lost the blanket axis: his wife reclaims the
blanket and sentences him to 9 more minutes, so hitting snooze is
compliance, not weakness. The numbers contradict each other (a 9-minute
sentence served from 6 until 7:47 is 107 minutes), the scene is the
universal blanket war, and the line snaps shut on the second person
holding the concrete object: "She kept the pillow." Twelve candidates
across twelve distinct mechanism families were drafted and scored in
`candidates.md` against a checklist from earlier post-mortems: an external
actor who deprives and passes a verdict, a second person with a concrete
object in a final hit of five words or fewer, a title that completes the
reversal alone, a double-axis reversal, a self-contradicting number
anchor, and no saturated cat-court, plant, or delivery-van premises. This
line ticked every box, then was revised once so the wife both deprives
and sentences, and the pillow lands as the final hit.

## Facts

| Item | Value |
| --- | --- |
| Bounty | The Funniest One-Line Excuse for Hitting Snooze |
| Prize pool | $2 across 8 places ($0.50 / $0.40 / $0.30 / $0.25 / $0.20 / $0.15 / $0.10 / $0.10) |
| Entry fee | None in the kit's structured fields (`entry_fee` absent); brief states entry is free |
| Gate | `/output/entry.txt`, UTF-8, one line, 1–120 characters |
| Entry length | 115 characters |
| Opened | 2026-12-16 08:07 Beijing |
| Deadline | 2026-12-17 08:10 Beijing |
| Repository | Created after the bounty opened, as required |

## How it runs

`main.ts` is a dependency-free Node program. It holds the entry as a
constant, runs guards before writing (gate length, slot order, number
anchor arithmetic, final-beat length, banned saturated phrases), writes
the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` or `/output/entry.txt`, then
reads it back and byte-compares. A read-only output directory exits
cleanly with code 0. Output is deterministic: every run writes identical
bytes.

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | The program: guards plus the one-line entry |
| `candidates.md` | Twelve scored candidates, top three, one revision |
| `output/entry.txt` | The generated entry, exactly as judged |
| `README.md` | This file |
| `LICENSE` | MIT license |
| `.makefun/owner.json` | Wallet ownership record for make.fun |

## License

MIT. See `LICENSE`.
