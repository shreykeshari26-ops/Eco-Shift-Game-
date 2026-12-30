# Echo Shift 🌀

**Become your own teammate.** An original time-rewind puzzle game built with ChatGPT for the Astra 6.3 Game Builders Challenge.

[▶ Play Echo Shift live](https://echo-shift-game-builder.redcoast128.chatgpt.site)

## About the game

What if the only teammate you needed was yourself from the past? Record a route, rewind time, and synchronize your present self with a ghost of your previous movements. Use your Echo to open doors, collect crystals, and escape increasingly challenging chambers.

## How to play

1. **Record** — move to a colored pressure plate, recording up to 32 moves or waits.
2. **Rewind** — release the Echo. You return to the starting tile, and your Echo repeats your recorded route one beat at a time.
3. **Synchronize** — only your Echo activates plates. Green plates hold doors open while occupied, blue plates remember a visit, and orange plates open doors briefly.
4. **Escape** — collect every crystal and reach the exit. Red beams activate every third beat, so time your moves carefully.

| Action | Controls |
|---|---|
| Move | WASD, arrow keys, on-screen D-pad or adjacent tile |
| Rewind / wait | Space or the rewind / wait buttons |
| Undo | Z |
| Reset | R |

## Features

- Six hand-designed puzzle chambers with progressive difficulty.
- Daily Remix with transformed layouts for replayability.
- Three distinct gate mechanics and timed hazards.
- Star ratings and local personal-best scores; fewer beats earns a better result.
- Responsive browser interface with keyboard and touch controls.
- No account, installation, server, paid API, or external game assets required.

## Tech stack

- HTML5 Canvas — game rendering
- CSS — responsive interface
- JavaScript ES modules — puzzle engine, controls and game state
- Web Audio API — optional original sound effects
- LocalStorage — personal records

## Run locally

```sh
git clone https://github.com/shreykeshari26-ops/Eco-Shift-Game-.git
cd Eco-Shift-Game-
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000 in your browser. No dependency installation or build step is needed.

## Project structure

```text
dist/
  index.html    # Game interface
  style.css     # Responsive styling
  engine.mjs    # Puzzle mechanics and chamber definitions
  game.mjs      # Canvas rendering, input and progression
tests/
  solve.mjs     # Automated puzzle-solvability checks
README.md
```

## Testing

```sh
node tests/solve.mjs
```

The automated solver verifies winning routes for all six original chambers and 18 mirrored variants (24 layouts total).

## Credits

Developed by Shreyansh Keshari with ChatGPT. The game logic, interface, geometric art and sound effects were created specifically for Echo Shift. No third-party game templates or music were used.

Learning references: [MDN Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API), [MDN Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API), and the [official challenge guide](https://www.astragamechallenge.com/guide/).

