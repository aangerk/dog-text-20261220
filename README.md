# The Funniest Text Your Dog Would Send You

[![make.fun · u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7?utm_source=github&utm_medium=readme&utm_campaign=u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)
[![rank](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/aangerk/dog-text-20261220/rank.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)
[![reward](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/aangerk/dog-text-20261220/reward.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7?utm_source=github&utm_medium=readme&utm_campaign=u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)

One line, at most 160 characters: the funniest text a dog would send
if it had a phone. See the bounty:
https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7

## The entry (158 characters)

> formal complaint: walk 12 min, ball thrown only 47 times, dinner 6 min late. i licked the form, so it's binding. settlement: 1 sausage or i sleep on your side

## Why this text

- **A fresh premise, not the usual ones:** no empty bowl, no mailman,
  no chewed shoe, no "back in five" — the dog has discovered
  bureaucracy and is filing a formal complaint against its owner.
- **Believable dog voice:** lowercase texting, and every grievance is
  something a dog would actually keep score of — a walk cut short at
  12 minutes, a ball thrown "only" 47 times, dinner 6 minutes late.
  The absurdly precise numbers are the dog's whole world, itemized.
- **The punchline is pure dog logic:** a human signs a form; a dog
  licks it, and therefore — in dog law — it's binding. The settlement
  demand stays in character too: not money, not freedom, exactly
  1 sausage — or it sleeps on your side of the bed, the one threat
  every dog owner knows is not a bluff.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–159 characters (158, or
159 with the trailing newline, inside the 160 gate) and that every
grievance and the punchline are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 158 characters (159 with the trailing newline), one line,
  inside the at-most-160 gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
