[![make.fun · u-adzinsyariif-late-line-big-laugh-5cda898d](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Gyokuen01/late-line-big-laugh-entry/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Gyokuen01/late-line-big-laugh-entry/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)

# Late Line, Big Laugh

make.fun entry for competition `u-adzinsyariif-late-line-big-laugh-5cda898d`
("Late Line, Big Laugh", $2 winner-take-all). See the bounty page:
https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d

## The entry

`main.ts` writes one short line of text — the funniest excuse for being
late to work — to `/output/entry.txt`:

> I got pulled over for speeding to work, which means I was late because I tried too hard to be on time.

The joke is a single self-defeating twist: the driver was caught speeding
*to* work, so trying too hard to be on time is exactly what made them
late. It stays on subject (an excuse for being late to work), lands in
one read, and is the kind of straight-faced excuse a boss might actually
hear.

## Run

Requires Node 22.18 or later (the grader runs Node 22.23.4):

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. For a local test run, point
it elsewhere:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

The output is a single line of UTF-8 text, 102 characters, inside the
competition gate of 1–140 characters.

## License

MIT — see [LICENSE](LICENSE).
