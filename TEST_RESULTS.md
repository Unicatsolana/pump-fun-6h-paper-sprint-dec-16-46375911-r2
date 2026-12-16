# Test results — Pump.fun 6H Paper Sprint (Dec 16)

Cutoff being fought: leaderboard dev metrics are withheld, but rank 2's title
claims dev net +181.07 SOL and rank 12 shows +31.34 SOL at 21.4% drawdown, so
the paid-10 dev cutoff sits somewhere in the tens of SOL. Our previous pump
entries graded +3 to +8 SOL dev — not close. Guardrails: round trip ≥0.01 SOL
in ≥20 coins, max drawdown ≤50%, PnL > 0 for a prize. The final is a fresh
6h window; dev is a 24h window (128,058 events, 1,222 coins, 1/16 mint
sample), so dev PnL overstates what a 6h final can pay and the shape matters
more than the exact number.

Tournament method: the kit's pilot local engine port (`tools/sim.ts` from the
kit baselines) for fast sweeps, each variant scored as the mean over 4
failed-tx keys, then the shipped parameters verified with the kit's own
`grade-local --driver process`. Sim and grade-local differ by the failed-tx
draw and seed, so sim means run a few SOL above the official grade.

## What the data said (event study, sampled trade events)

Forward price return by state at entry:

| Bucket | n | fwd +50 slots | fwd +200 slots |
|---|---|---|---|
| Reserve 10–20 SOL | 3,989 | −1.7% | −4.6% |
| Reserve 35–55 SOL | 2,384 | +0.3% | −0.8% |
| Price < 0.5x peak (dip) | 2,408 | −5.5% | −7.6% |
| Price 0.85–0.95x peak | 3,438 | +0.8% | +0.1% |
| Return last 200 slots +40–100% | 1,031 | +1.5% | +4.0% |
| Return last 200 slots +100–300% | 430 | +3.2% | +12.3% |
| Return last 200 slots > +300% | 73 | +22.5% | +64.1% |
| Decayed flow < −0.5x reserve | 871 | −9.5% | −11.3% |

Plateau and dip entries bleed; violent momentum continues. Every family
below was graded against that.

## Tournament (sim mean over 4 fail keys; DD = worst of the 4)

| Family / variant | Net PnL (SOL) | DD | Fills / coins |
|---|---|---|---|
| Plateau skim, target 90% equity, R≥18 | −9.40 | 0.97 | 1,182 / 49 |
| Plateau skim, target 25%, R≥45, tight stops | −5.07 | 0.62 | 624 / 56 |
| Momentum ret200≥40%, target 40% | −6.72 | 0.71 | 1,213 / 105 |
| Winner pyramid, small seed 3.5%, loose entry | −4.26 | 0.66 | 751 / 141 |
| Pyramid + ret200≥100% entry | +1.08 | 0.21 | 262 / 30 |
| Filler-lane only (24 coins, then stops) | +2.17 | 0.18 | 229 / 24 |
| Momentum entry ret200≥100%, seed 3.5% | +6.33 | 0.24 | 430 / 56 |
| … seed 15% of equity | +7.17 | 0.39 | 837 / 56 |
| … seed 25% of equity | +15.35 | 0.40 | 1,340 / 56 |
| … ret200≥120%, seed 25% | +30.36 | 0.40 | 1,270 / 47 |
| … + price within 15% of peak (dipMin 0.85) | +41.45 | 0.40 | 1,349 / 45 |
| … + trail 18% (from 28%) | +42.52 | 0.40 | 1,317 / 45 |
| **Shipped: + adds only within 1.8x avg cost** | **+46.81** | **0.40** | **1,320 / 45** |

Neighbourhood of the shipped point (one factor at a time): ret200 1.1/1.3 →
+38.95/+38.44; dipMin 0.80/0.90 → +37.06/+37.31; trail 0.15/0.20 →
+43.10/+35.93; seed 23%/27% → +33.54/+25.93; addMax 1.5/2.0 → +44.13/+43.01;
bank 30% → +46.17. The point sits on a plateau in the high-30s to mid-40s,
not a spike. Excluding the best trip the shipped sim mean is +32.10 SOL;
excluding the top 3, +17.94 SOL — concentrated, as every paid shape on this
template is, but not one-coin.

Dead ends worth recording: sizing big at entry (target ≥40% before any mark
proof) always lost; skim-heavy plateau harvesting lost at every skim rate;
dip-buying lost; tighter hard stops (0.8x) and earlier banks both cut the
winner tail that pays for everything.

## Shipped parameters

Entry: reserve 4–60 SOL, ≥25 trades, ≥15 buyers, buy share ≥50%, decayed
flow ≥0.8 SOL (250-slot half-life), age ≤3,000 slots, price ≥85% of peak,
return over last ~200 slots ≥+120%. Breadth lane: first 24 coins with
reserve 4–60, ≥25 trades, ≥15 buyers, flow ≥0.8, seeded at 2% then built to
the same target. Seed target 25% of marked equity (2 SOL floor); winner
tiers 12% / 35% / 90% / 180% of equity at peak marks 1.4x / 2x / 3x / 4.5x;
adds only within 1.8x average cost and 30% of peak price. Banks: sell 40% at
2x / 3x / 5x / 8x. Skim: above 1.8x mark, sell 30% at +10% over cost, at
most every 10 slots. Exits: stop 0.68x, trail 18% under peak price armed at
1.8x mark, time stop 350 slots under 1.05x, reserve <1.2 SOL, flow reversal.
Drawdown brake past 20% / 32%.

## Official grade-local (kit CLI, process driver)

```
net PnL   40.282934489 SOL  (return 4.028293448, 90% interval 10.128256075 .. 76.591056299 SOL)
top coins 3 coins made 49% of the gains; without them net PnL is 13.33 SOL
trading   1206 fills over 45 coins, 46 round trips, win rate 0.413043478, max drawdown 0.397249604, 97 rejected, 27 failed
fees      4.961237882 SOL curve + 0.129780000 SOL tx; at 2x fees net PnL 34.348589953 SOL
guardrails met (45 coins hold a round trip of at least 0.010000000 SOL, drawdown ok)
action_log_sha256 d272883d612af291651faa4e03a0222b913efcd2c23c05fdf2cda9122fed0fe2
L1 regrade reproduced byte for byte
```

Process driver, not docker: score stands, result_sha256 differs from the
server's for that reason alone.

Stress (`grade-local --stress 10`): median −9.25 SOL, p10 −9.82, p90 +0.96;
8 of 10 rebuilt copies lost money and the dev score sits above all 10. Read
that plainly: the +40.28 leans hard on this window's particular runners, and
at 25%-of-equity seed size a window without them bleeds most of the bankroll
before the drawdown brake bites. Block-surrogate copies also break the
price-path continuity the momentum signal reads, so they are a harsher test
than a fresh real window; either way, dev PnL is not expected final PnL.

## Distance to cutoff, honestly

+40.28 SOL dev is 8.94 SOL above the +31.34 SOL shown at rank 12 and about
141 SOL under the +181.07 SOL claimed at rank 2. The paid-10 cutoff is
somewhere between those marks; on dev numbers this entry plausibly sits
around the paid boundary (roughly rank 8–12), not safely inside it. The
final is a fresh 6h window with roughly a quarter of the dev window's
opportunities: the same shape needs the final window to contain one or two
violent runners it catches at seed size and pyramids. Predicted final rank:
inside paid places only if a runner repeats; a quiet window lands it
mid-field with a small positive or negative PnL. That variance is the entry:
every safer variant tested graded under +8 SOL dev and had no path to the
cutoff at all.

## e2 iteration (2026-12-16, not submitted — daily quota full)

Live dev leaderboard at iteration time: rank 1 +302.3, rank 5 +84.6,
rank 8 +48.3, rank 9 +46.3, paid-10 cutoff +33.05 SOL, 1,783 entries.
e1 graded +40.28 dev, on the paid boundary. Target: dev ≥ +50.

Tournament over axes e1 had not tried (same sim, mean over failed-tx keys,
e1 baseline reproduced exactly at sim mean +46.81 over 4 keys / +42.56
over 8 keys): tier fracs/marks, skim frac/arm/pct/every, stop, trail arm,
time stop, max positions, reserve bounds, buyer/trade/flow filters,
ret50, max age, re-entry, add dip/flow gates, bank marks/frac, seed
floor, breadth, cash reserve, flow half-life, launch multiple, buy share,
flow/reserve exits, dipMax, buy cadence, cap use, stale slots, and a
parameterised drawdown brake. Most entry filters never bind (violent
momentum coins already pass them); most axes graded under e1.

The one axis that beat e1 on every key: **dipMax** — enter only on a
pullback 7–8% under the peak instead of at the peak print. dipMax
0.91/0.92/0.93 sim means (4 keys) +51.41/+53.05/+51.66 vs e1 +46.81, a
plateau, not a spike (0.90: +45.27, 0.94: +44.41). Stacked with trail
0.25 (from 0.18), addMax 1.65 (from 1.8) and a stronger drawdown brake
(0.4/0.2 from 0.6/0.35), each of which also helped on the dipMax base:
8-key sim mean **+50.30** vs e1 +42.56, wins 6 of 8 keys head-to-head,
ex-best-trip +34.02 vs +28.67, ex-top-3 +20.11 vs +15.17. Neighbourhood
of the shipped point (4 keys) stays +48 to +59. Runner-up
(dipMax 0.93 + addMax 2.0 + strong brake) 8-key mean +49.40 with a
better worst key (+37.54 vs +28.38); shipped point chosen on mean/ex3.

Drawdown did not reach the 35% aim: worst-key sim DD 0.431, grade DD
0.385. An entry stop past 18–25% drawdown cut DD to ~0.23–0.27 but
collapsed PnL to ~+5 and broke the 20-coin guardrail (12–13 coins);
earlier/stronger brakes barely moved DD because the trough is a mark
plunge on open positions. Guardrail DD ≤50% holds with margin.

Official grade-local (kit CLI, process driver, worktree):

```
net PnL   55.187785023 SOL  (return 5.518778502, 90% interval 19.812918083 .. 98.757224827 SOL)
top coins 3 coins made 52% of the gains; without them net PnL is 22.77 SOL
trading   1075 fills over 37 coins, 37 round trips, win rate 0.432432432, max drawdown 0.385404371, 69 rejected, 23 failed
fees      4.300015860 SOL curve + 0.115605000 SOL tx; at 2x fees net PnL 46.770820110 SOL
guardrails met (37 coins hold a round trip of at least 0.010000000 SOL, drawdown ok)
action_log_sha256 a1dad07245b46eb204b0516cff433d685b04e6dca637424789858c7efd1e68c4
L1 regrade reproduced byte for byte
```

Distance: +55.19 dev is +22.14 SOL over the +33.05 paid-10 cutoff and
+6.89 over rank 8 (+48.3), still 29.4 under rank 5 (+84.6) — predicted
dev rank roughly 6–8. Final is a fresh 6h window; same runner-dependence
caveat as e1 applies.

## Risk analysis: the fresh 6h final

Dev is a 24h window. The final is a fresh 6h window, roughly a
quarter of the dev window's length, on coins this bot has never
seen. Nothing about +55.19 dev transfers as a number. What
transfers is the shape, and the shape has three specific ways to
lose the paid places in 6h.

First, runner supply. Dev gains were concentrated: 3 coins made
52% of the gains, and without them net PnL is +22.77 SOL over
24h. In a 6h window the bot needs at least one coin that goes up
120%+ over 200 slots, pulls back 8-15%, then keeps running long
enough for tier adds to build cost toward 90-180% of equity. If
the final window has no such coin, seeds at 25% of equity bleed
through 0.68x stops and 350-slot time stops, the brake shrinks
later seeds, and the result lands small positive to negative.
Every safer variant tested graded under +8 SOL dev, so there is
no version of this bot that both survives a quiet window and
reaches a +33.05-class cutoff in a loud one. The variance is the
entry fee for the cutoff.

Second, fill mechanics at size. Buys are capped at 1% of real
reserve per batch with 2-slot latency. On a 20 SOL reserve that
is 0.2 SOL a batch, so reaching even the 25% seed target on a
grown equity takes many batches while price moves. Adds stop at
1.65x average cost, so a coin that gaps straight through that
level gets a seed and no pyramid, and the bank rungs harvest a
small position. Dev had 69 rejected and 23 failed orders out of
1,075 fills; a final window with thinner reserves raises that
rate and shrinks effective size below what the tier table asks
for. Fees already took 4.30 SOL curve plus 0.12 SOL tx on dev,
and at 2x fees dev PnL falls to +46.77, still over the cutoff,
so fees alone do not break the entry. Rejected size on the one
runner that matters could.

Third, drawdown timing. Dev max drawdown was 0.385 against a 50%
guardrail, worst sim key 0.431. The trough was a mark plunge on
open positions, not realized losses, and the brake only shrinks
new cost targets; it does not cut open positions. In 6h, a
plunge early, before any banked rung, marks equity down while
five seeds sit open, and if two of those coins then hit their
0.68x stops the marked drawdown can approach the guardrail
before the brake has anything to shrink. The margin is 0.115 on
the dev grade and 0.069 on the worst sim key. That is the
thinnest number in this entry, thinner than the +22.14 SOL PnL
gap, and it is why the brake strengths (0.4x past 20%, 0.2x past
32%) were raised in e2 even though drawdown stayed at 0.385:
the brake protects the guardrail in the bad ordering, not the
average one.

What would change the call: a final window where violent
momentum stops continuing. The whole entry rests on the dev
event study bucket where coins up over 100% in 200 slots
averaged +12.3% over the next 200, and over 300% averaged
+64.1%. If the fresh window's regime flips that bucket negative,
dipMax pullback entries are just slower falling knives and no
parameter in this file fixes it. That regime risk cannot be
hedged inside one entry; it is priced by the +22.14 dev gap over
cutoff and the 6 of 8 sim keys won head-to-head against e1.

Predicted final outcome, stated as a range because a point
estimate would be invented: paid places if one or two violent
runners repeat and get pyramided, mid-field small positive or
negative if the window is quiet, guardrail breach only in the
early-plunge ordering above. Dev rank prediction stays 6-8
against the +33.05 paid-10 cutoff.
