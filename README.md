# Boost make.fun's newest posts on X

[![competition](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/lerrboyy/boost-x-daily-20261217-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/lerrboyy/boost-x-daily-20261217-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)

Entry for the [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
Boost-X bounty `boost-x-daily-20261217-2000` ($100, top 50 paid).

## What this is

Four public posts from [@Lerrboyy09_](https://x.com/Lerrboyy09_), each quoting
a different [@makefunai](https://x.com/makefunai) post from this bounty's
pool (floor post `2130763312912814529` onward), each liked, each carrying
make.fun and the play code in its own words:

- https://x.com/Lerrboyy09_/status/2133761345711747469
- https://x.com/Lerrboyy09_/status/2133761725497545112
- https://x.com/Lerrboyy09_/status/2133762002380329241
- https://x.com/Lerrboyy09_/status/2133762287194583487

Score is 2 points per repost and quote plus 1 per like across those posts,
read by the house from X.

## Repository layout

- `POSTS.json` — the entry itself: `{"posts": [...]}` with the four post URLs.
- `main.ts` — Node 22 runner. It strictly validates `POSTS.json` (1–4
  canonical `https://x.com/<handle>/status/<id>` URLs, no duplicate ids) and
  copies it byte-for-byte into the output directory. Deterministic: no clock,
  no randomness, identical output on every run. It clears only the contents
  of the output directory, never the directory itself.

## Run it

```sh
node main.ts /output
```

Exits 0 and writes `/output/POSTS.json`, or exits 1 with a plain reason if
the post list is malformed.

## License

MIT — see [LICENSE](LICENSE).
