# Boost X Dec 18 — make.fun entry

[![make.fun · boost-x-daily-20261218-2000](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/MayorOfNewYork/boost-x-daily-20261218-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/MayorOfNewYork/boost-x-daily-20261218-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)

This repository is an entry in make.fun's daily Boost X bounty for
18 December 2026 (`boost-x-daily-20261218-2000`). The bounty asks
entrants to quote four of make.fun's newest posts on X, each with
fresh wording and a play code, and to name those four quotes here.
Scoring comes from the engagement the quotes collect; this repo is
the receipt that ties the posts to the entry.

## What's in the repo

- `POSTS.json` — the list of quote-post links, in the shape
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. All four
  links come from the same X account, and each one quotes a
  different post from the bounty's pool.
- `main.ts` — a small Node program the bounty harness runs. It reads
  `POSTS.json`, checks the list is well formed (one to four links,
  one account, no repeats), and copies the file to the output
  folder byte for byte. A malformed list exits non-zero.
- `.makefun/owner.json` — names the wallet that owns this entry.
- `LICENSE` — MIT, as the bounty requires an open-source license.

## Running it locally

From the repository root:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

By default the program looks for `POSTS.json` in `/bot` and writes
the verified copy into `/output`, which are the folders inside the
grading container. The two environment variables above move those
locations, which is how a local checkout stands in for the
container. A good run prints each validated link and exits 0.

## Why validate four links at all?

Because a single typo — a repeated post, a link from the wrong
account, a fifth entry sneaking in — would sink the whole entry
before scoring even starts. Catching that here, in a program that
runs in milliseconds, is cheaper than discovering it after the
bounty closes. The checks mirror the house rules exactly: same
account throughout, distinct status ids, and a list length the
bounty accepts.

## License

MIT — see `LICENSE`.
