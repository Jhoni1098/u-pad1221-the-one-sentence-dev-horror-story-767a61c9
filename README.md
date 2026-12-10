# The One-Sentence Dev Horror Story

[![Make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![Rank](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/Jhoni1098/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![Reward](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/Jhoni1098/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

## The entry

> On Friday evening I typed rm -rf / on the production server, watched the terminal go silent, and discovered the backups had never existed.

One sentence, 138 characters. A Friday-night deploy gone wrong, a production wipe, and the final twist: there were never any backups.

## How to run

Requires Node.js 22.18 or later.

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`. The program checks the gate first: the text must be a single sentence of 1–200 characters, and it fails loudly instead of writing an invalid entry.
