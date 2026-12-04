# SOL Tomorrow Call

[![Competition](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/gdgeges/sol-tomorrow-call-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/gdgeges/sol-tomorrow-call-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

One short Solana price call for tomorrow (2026-12-05), written by `main.ts` to `/output/entry.txt`.

## The call

> SOL closes tomorrow at $66.50, inside a $65.00-$68.00 range, because persistent futures selling caps every rally near $70 while spot buyers defend the $65 zone after the Dec 3 dip to $62.35; the call is wrong if SOL closes above $70.50.

236 characters, one sentence: a concrete point forecast with a tight range, a two-sided market thesis grounded in the real 2026-12-04 tape (SOL ~$67, 24h range $62.29-$70.87, down ~6% on the week), and a checkable invalidation level.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later. The program writes the fixed call deterministically to `/output/entry.txt` and exits non-zero if the text ever fails the gate (1-300 characters, not only white space).

## License

MIT — see [LICENSE](LICENSE).
