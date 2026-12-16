# best-spot-the-difference-game-20261216-0400

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/nindafahila/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/nindafahila/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Twin Tides** — a spot-the-difference hunt across four hand-drawn scenes:
a harbour at dawn, a market at noon, an observatory at night and a
greenhouse in the rain. Each pair of pictures hides 11–12 differences of
colour, count and things quietly missing. A big counter always shows how
many remain; found differences ring in coral with a green tick on both
panels. Wrong clicks cost 5 seconds, hints cost 40 points, and quick
finds build a combo that pays extra. Every find also names what changed,
so the game teaches your eye as you play.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 in desktop Chrome
```

The game is static files under `game/` and plays with no network request.
Screenshots in `screenshots/` are real renders of its staged mid-hunt
scenes (`?shot=cover|market|observatory|greenhouse`).

## How to play

- **Mouse click** either picture to mark a difference
- **Arrow keys** move the lens · **Enter** marks · **Shift** moves faster
- **H** hint (golden ring, −40) · **P** pause · **M** mute
- Clear all four pictures for stars, time bonuses and a final score

## Layout

- `game/src/scenes.js` — the four pictures and their hidden differences
- `game/src/game.js` — timer, score, combo, hints, rings, keyboard lens
- `game/src/audio.js` — synthesized find/wrong/hint/clear sounds
- `game/src/main.js` — boot and screenshot staging
- `main.ts` — hands `game/` + `screenshots/` + `dossier.json` to `/output`
