# Hammer & House — Curling Duel

[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/c/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/seviragrup45/hammer-and-house-curling/rank.svg)](https://make.fun/c/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/seviragrup45/hammer-and-house-curling/reward.svg)](https://make.fun/c/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A self-contained, top-down 2D HTML5 curling duel built in a single zero-dependency file (`game/index.html`). Play **Teal** against the **Amber AI** over 4 ends on a crisp pebbled ice sheet with realistic speed-dependent lateral curl, stone-stone granite collisions, live broom sweeping, and WebAudio foley.

## How to Play

1. Aim down the sheet with your mouse — the dotted trajectory mirrors the live friction and curl physics, including collision ghost previews and deflection arrows.
2. Select a shot weight preset (`1` Guard, `2` Draw, `3` Takeout) to highlight its target zone on the power meter.
3. Choose spin direction (`A` / `←` Out-Turn or `D` / `→` In-Turn) to bend around guards.
4. Hold the **left mouse button** or **Space** to charge shot power, then **release** to deliver.
5. While your stone slides, hold **Space** or the **mouse button** to sweep ahead of the stone — lowering friction and straightening the curl while managing broom heat.

## Controls

| Input | Action |
|---|---|
| Mouse Move | Aim delivery angle |
| Hold / Release Mouse or `Space` | Charge power & deliver stone |
| Hold Mouse or `Space` (sliding) | Sweep ice ahead of stone |
| `A` / `←` and `D` / `→` | Switch Out-Turn / In-Turn curl |
| `1` / `2` / `3` | Guard / Draw / Takeout power guide |
| `P` | Pause / Resume |
| `R` | Restart match |
| `M` | Mute / Unmute foley sound |

## Rules Summary

- **4 ends**, **6 stones per team** per end, alternating throws.
- **Hammer** (last stone of the end) starts with Amber in End 1 and passes to whichever team did **not** score in the previous end (stays unchanged on a blank end).
- Stones stopping short of the far hog line, leaving the side boards, or passing completely behind the back line are removed.
- At the end of all 12 throws, the team with the stone closest to the button scores **1 point per stone** touching/inside the 12-foot house that is closer than the opponent's best stone.

## Screenshot States

Open `game/index.html` with query parameters to jump directly to deterministic showcase scenes:

- `?shot=play` — Mid-delivery sweeping shot with active broom, glossy trail, and stones in the house
- `?shot=aim` — Aiming view with curved dotted trajectory, deflection preview, and charged power meter
- `?shot=score` — End-of-end scoring overlay with highlighted scoring stones and running scoreboard

## Run Instructions

Play directly offline:

```bash
open game/index.html
```

Package output and generate `dossier.json` (Node 22+):

```bash
MAKEFUN_OUTPUT_DIR=/tmp/curl-out node main.ts
```

## License

MIT License — see [LICENSE](LICENSE).
