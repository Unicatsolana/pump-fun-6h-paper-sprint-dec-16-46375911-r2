// Pump.fun 6H Paper Sprint (Dec 16), entry e2.
//
// Wiring only. All trading decisions live in strategy.ts; this file
// hands the strategy to the kit SDK shim in vendor/makefun-bot.ts
// and does nothing else. Keeping main.ts this thin is deliberate:
// the harness replays batches through the shim, and any logic here
// would sit outside the strategy the tournament actually graded.
//
// Harness terms this bot was built against:
//   - 10 SOL of paper capital at the start of the window.
//   - At most 5 open positions at once.
//   - Each buy is capped at 1% of the coin's real SOL reserve per
//     batch, so a seed target is reached tranche by tranche over
//     many batches, never in one order.
//   - 2-slot fill latency: an order placed on this batch fills
//     against a later curve state, which is why strategy.ts sizes
//     sells under the real reserve instead of trusting the quote
//     at decision time.
//   - Scored on net PnL over a fresh 6h final window, with
//     guardrails of at least 20 round-tripped coins and max
//     drawdown at most 50%.
//
// DEFAULT_PARAMS is the e2 tournament point: violent-momentum
// entry on an 8-15% pullback (dipMax 0.92, dipMin 0.85), adds only
// within 1.65x average cost, 25% trail under peak price armed at
// a 1.8x peak mark, skim above 1.8x, and a drawdown brake scaling
// cost targets to 0.4x / 0.2x past 20% / 32% drawdown. Dev
// grade-local for this exact parameter set: +55.19 SOL net, max
// drawdown 0.385, 1,075 fills over 37 coins. The paid-10 dev
// cutoff at iteration time was +33.05 SOL, so the dev gap is
// +22.14 SOL; the final window is fresh and owes this bot nothing.
//
// No clock, environment, randomness, or network reads anywhere in
// the entry. The same batch sequence always produces the same
// orders, which is what makes the grade-local result reproducible
// byte for byte on regrade.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot({ onBatch: createStrategy(DEFAULT_PARAMS) });
