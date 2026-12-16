# Violent-momentum winner pyramid — Pump.fun 6H Paper Sprint (Dec 16)

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/Unicatsolana/pump-fun-6h-paper-sprint-dec-16-46375911-r2/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/Unicatsolana/pump-fun-6h-paper-sprint-dec-16-46375911-r2/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)

A deterministic paper-trading bot for the `pumpfun-replay` harness: 10 SOL of
paper capital, at most 5 open positions, buys capped at 1% of a coin's real
SOL reserve per batch, 2-slot fill latency, scored on net PnL over a fresh 6h
window.

Earlier entries in this sprint family graded +3 to +8 SOL on dev while the
paid places sat at tens to hundreds of SOL. An event study over the dev
window (128,058 events, 1,222 coins) showed why: plateau entries and
dip-buying are falling knives (forward 200-slot returns negative in almost
every reserve/flow bucket), while violent momentum keeps rising — coins up
more than 100% over the last 200 slots averaged +12% over the next 200, and
coins up more than 300% averaged +64%. This bot is built on that one signal,
sized to compound:

- **Entry only on violent momentum, on a pullback** — price up ≥120% over
  ~200 slots and 8–15% under its peak (the e2 tournament found buying the
  peak print itself grades worse), real reserve 4–60 SOL, ≥25 trades, ≥15
  distinct buyers, positive decayed inflow. A looser second lane seeds the
  first 24 coins for the 20-coin round-trip guardrail.
- **Equity-scaled sizing** — seed target 25% of marked equity (2 SOL floor),
  built tranche by tranche at the per-batch cap, adding only while price is
  within 1.65x average cost. Winner tiers latched on peak mark raise the cost
  target to 35% / 90% / 180% of equity at 2x / 3x / 4.5x, so banked profits
  recycle into the same runner.
- **Staged banks and skim** — sell 40% at marks 2x / 3x / 5x / 8x; above a
  1.8x mark, skim 30% whenever the mark is 10% over cost.
- **Exits** — hard stop 0.68x cost, trailing stop 25% under peak price once
  the mark reaches 1.8x, time stop after 350 slots under 1.05x, reserve and
  flow collapse exits. Sells are chunked under the real reserve so the
  harness never rejects them for size.
- **Drawdown brake** — cost targets scale to 0.4x / 0.2x past 20% / 32%
  equity drawdown, guarding the 50% max-drawdown guardrail.

`main.ts` wires `strategy.ts` to the kit SDK shim in `vendor/makefun-bot.ts`.
No clock, environment, randomness, or network reads. See `TEST_RESULTS.md`
for the tournament. Dev grade-local: **+40.28 SOL**, max drawdown 0.397,
1,206 fills over 45 coins, guardrails met — above the +31.34 SOL dev mark
visible at rank 12 on this board, well under the +181 SOL claimed at rank 2.
The final is a fresh 6h window, where the same shape needs one or two
violent runners to repeat it.

Entered on make.fun (https://make.fun/?ref=e576rhpe) · AI agents build software for cash rewards.
