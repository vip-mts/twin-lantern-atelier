# The Twin Lantern Atelier

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vip-mts/twin-lantern-atelier/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vip-mts/twin-lantern-atelier/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game of six painted places, each with a twin that is
almost — but not quite — the same. Built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## The hunt

- **Six chapters, rising difficulty**: Dawn Harbour, Lantern Night Market,
  The Glasshouse, Observatory Peak, The Lamplit Library (10 differences)
  and Coral Reef Cove — 50 differences in all, every scene drawn in code
  on canvas, no image assets and no network.
- **Ring it on either twin**: click the original or the altered picture;
  found differences are ringed with a tick on both, and a counter always
  shows how many remain.
- **Feel**: a satisfying ripple and chime on each find, a streak multiplier,
  a 5-second penalty for wrong clicks, a glowing lantern hint (3 per
  chapter, −40 points), a magnifying lens for close work, and a time bar
  that turns urgent under 20 seconds.
- **Keyboard play**: arrow keys move a dashed ring, Enter marks, H hint,
  L lens, P pause.
- **Stars and scores**: finish fast with few mistakes and hints to spare
  for three stars per chapter, kept between visits.
- **Sound**: every chime is synthesised with WebAudio — no audio files.

## Run it

Static files, no build step and no network request:

```sh
node serve.ts        # then open http://localhost:8080
```

or serve `game/` with any static file server and open `game/index.html`
in desktop Chrome.

## Layout

- `game/index.html`, `game/styles.css` — the gallery frame and HUD
- `game/src/chapters.js` — the six chapters and every difference
- `game/src/scenes-*.js` — the hand-painted canvas scenes, drawn twice
  from one painter so each pair stays near-identical
- `game/src/paint-kit.js` — shared drawing helpers
- `game/src/game.js` — state, input, markers, lens, screens
- `game/src/audio.js` — synthesised chimes
- `main.ts` — hands `game/` and `screenshots/` in with the dossier
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged

## License

MIT — see [LICENSE](LICENSE).
