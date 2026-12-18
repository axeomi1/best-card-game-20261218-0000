# TIDEWRACK — a harbour duel of four currents: 54 cards, 9 named rivals with readable intents, 3x3 tide-grid line claims, suit-chain combos, double-or-nothing gambit stakes, 4 deck archetypes, 15 harbour charms, 4 modes · v2

[![Competition](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![Rank](https://make.fun/badge/best-card-game-20261218-0000/axeomi1/best-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![Reward](https://make.fun/badge/best-card-game-20261218-0000/axeomi1/best-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Nine rivals hold the harbour and the tide is coming in. **Tidewrack** is an original
four-current card duel: Brine, Coral, Gull and Deep, 54 cards in all, every card with a
readable cost, rank, kind, power, rules text and flavour line.

## The decisions

- **Readable intents** — your rival's next card is shown face-up before you act.
  Guard the big strike, race the mend, hex the hex. No hidden information, ever.
- **3x3 tide grid (new in v2)** — every card you play claims a harbour cell in its
  suit's colour; click a cell to aim. Complete a row, column or diagonal of one
  current for +6 power and a draw, and the tide washes the line clean. Your rival
  claims a cell each turn, blocks your lines, and completing theirs surges 4 damage
  into your hull. Grid, chains and stakes all feed the same power number.
- **Suit-chain combos** — play the same current back-to-back: chain x2 adds +2 power,
  x3 adds +5 and draws a card, x4 surges. Rising rank sequences (4-5-6) add +3.
  The suit ring (Brine > Coral > Gull > Deep > Brine) adds +2 with advantage.
- **Gambit stakes** — double your score multiplier up to x8 whenever you dare;
  each doubling makes rival strikes hit +1 harder. Double or nothing, for real.
- **4 deck archetypes** — Undertow Tempo, Reef Wall, Pier Thief, The Long Dark:
  real 24-card compositions weighted by suit, each with a starting charm.
- **15 harbour charms** — passive relics drafted after ladder wins (Moon Chart,
  Wreck Coin, Storm Kettle, Tide Stone...) that bend energy, chains, hexes, stakes
  and the tide grid.
- **9 named rivals** — Mabel Quist the Ebb Accountant, Corvin Hale, Pippa Sorn,
  Tomas Rill the Ferryman, Ossian Vane the Drowned Choirmaster, Cressida Marrow
  the Coral Undertaker, Sister Wrack, Ferris Quill of the Gull Parliament, and
  Admiral Nocturne of the Returning Sea. Each has a personality, deck leaning,
  taunts and defeat lines.

## Modes (4)

1. **Campaign Ladder** — climb all nine rivals, carry your hull, draft charms,
   weather harbour events between rungs.
2. **Quick Duel** — pick any rival, one fight, fresh hull.
3. **Seeded Challenge** — a seed deals the identical duel to everyone; beat harbour par.
4. **Endless Tide** — rivals return stronger forever; survive as many tides as you can.

## Play

Keyboard + mouse: click cards or press 1-7, click a tide cell to aim the next card,
Enter ends the turn (the rival plays the shown intent), G doubles the stakes,
H opens help, Esc returns to the title.
Static files under `game/`, no build step, no network: `node serve.ts` then open
http://127.0.0.1:8080. Art is procedural SVG/canvas, sound is WebAudio-synthesised.

## Structure

`game/src/data` (54 cards, 9 rivals, 15 charms, 4 archetypes, story), `sim`
(duel engine, readable intents, tide grid, combo chains, gambit stakes), `modes`, `ui`
(screens), `fx` (painted harbour backdrop, particles, banners, sound) and
`game/styles`. `main.ts` packages `game/` + `screenshots/` and writes `dossier.json`.
