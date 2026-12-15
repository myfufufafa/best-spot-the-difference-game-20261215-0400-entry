# The Clockmaker's Twins — Spot the Difference

[![Scene](https://img.shields.io/badge/scenes-4%20%C3%97%2010%20differences-c9973f)](game/index.html)
[![Play](https://img.shields.io/badge/play-static%20browser%20game-274b4f)](game/index.html)
[![License](https://img.shields.io/badge/license-MIT-7d3b34)](LICENSE)

A complete spot-the-difference game that runs from static files in a desktop
browser — no network, no build step, no assets to download. Every picture is
drawn procedurally on canvas by the game's own code, twice from the same
drawing routine, so the twins are near-identical by construction and each of
the ten differences per scene is fair.

## The four twins

1. **The Clockmaker's Atelier** — gears, jars, a cat, and a clock that lies.
2. **The Glass Greenhouse** — hanging pots, a butterfly, and one suspicious bee.
3. **The Night Train Cabin** — luggage, steam, and a ticket that walks away.
4. **The Observatory Deck** — constellations, a comet, and a ringed planet.

Each scene hides **10 differences** (40 in total): changed colours, missing
objects, moved clock hands, lost stripes, extra leaves. The clock tightens
per scene (150 → 135 → 120 → 105 seconds).

## How to play

- **Mouse:** click a difference on either picture. Found differences get a
  numbered brass marker on both panels; the HUD counts how many are LEFT.
- **Keyboard:** arrow keys move the brass ring, Enter marks, H hints,
  R restarts, 1–4 switch unlocked scenes, M mutes.
- A wrong click costs **5 seconds** and breaks your streak. Consecutive
  finds build a streak bonus (100 + 25 per streak step).
- **3 hints** per scene: a breathing green ring circles one hidden
  difference, for −50 points.
- Finish a scene for a time bonus and up to ★★★; finishing unlocks the next.

## Run it

Serve `game/` with any static server, or open `game/index.html` in desktop
Chrome. To hand the entry in the make.fun way:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`
with `buildDossier` from `vendor/makefun-game.ts` (the kit's copy, unchanged).

## Layout

| File | Job |
|---|---|
| `game/index.html` | HUD, panels, overlay |
| `game/styles.css` | brass-and-teal presentation |
| `game/src/paint.js` | canvas primitives (gears, clocks, plants, books) |
| `game/src/scenes.js` | the four twin pictures + their 40 differences |
| `game/src/game.js` | state, input, timer, scoring, markers |
| `game/src/audio.js` | procedural WebAudio feedback |
| `main.ts` | copies the game out and writes the dossier |
| `screenshots/` | real renders of the game (`?shot=1` … `?shot=4`) |

MIT licensed. Original art, names and code; no commercial game was copied.
