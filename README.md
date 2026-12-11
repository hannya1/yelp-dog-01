[![make.fun bounty](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/hannya1/yelp-dog-01/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/hannya1/yelp-dog-01/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

# Your Dog's One-Line Yelp Review of Living With You

By rizkiajjh0.

> 3/5 stars. Beth's sourdough starter gets fed twice a day and never has to sit. I stay for the toast crumbs.

A 3/5 review of Beth's sourdough household: the dog sees her starter as a rival pet that gets two meals a day without even sitting on command. The unfair feeding arrangement earns the complaint; toast crumbs keep the dog coming back. Beth's starter supplies both the competition and the consolation.

## How it works

Run with Node 22 (with TypeScript support enabled) or newer; no dependencies are needed:

```sh
node main.ts
```

The program validates the 107-character review, writes UTF-8 `entry.txt` without a trailing newline, and prints the character count and review. Output defaults to `/output`; set `MAKEFUN_OUTPUT_DIR` to choose another directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/yelp-dog-out node main.ts
```
