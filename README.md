# Rapid BTC Call Sprint

[![Rapid BTC Call Sprint](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/samidyt/rapid-btc-call-sprint-makefun/rank.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/samidyt/rapid-btc-call-sprint-makefun/reward.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the [make.fun Rapid BTC Call Sprint](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8) competition.

## The call

Bitcoin has dropped below $46,000 — down 13% in a day and 19% in a week. The program writes one committed line to `/output/entry.txt`:

> Bitcoin drops to $42,000 by Monday: the 13% flush liquidated leveraged longs, leaving no bid until the $40k-$42k demand shelf.

Direction, level, and timeframe in one sentence, with the signal behind it: the flush wiped leveraged longs, so the path of least resistance is down to the next real demand shelf.

## Run

Requires Node 22.18 or later. No dependencies, no network access.

```sh
node main.ts
```

This writes `/output/entry.txt` (126 characters, inside the 1–160 gate). Set `MAKEFUN_OUTPUT_DIR` to write elsewhere.

## License

MIT — see [LICENSE](LICENSE).
