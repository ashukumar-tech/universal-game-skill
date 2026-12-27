---
name: universal-game-skill
description: Build complete playable 2D/3D browser games (HTML5 Canvas, Phaser 3, Three.js) and viral 9:16 game-trailer Reels using AI coding agents. Integrates cleanly with agent-sprite-forge for AI sprite sheets, provides zero-cost procedural fallbacks, and pairs with universal-video-skill for Remotion trailers.
---

# Universal Game Skill (Router)

You are building a **complete, responsive, playable game** (and optionally a **9:16 launch trailer Reel**).  
Follow this lightweight workflow and read **only** the reference module needed for the current step.

---

## Core Workflow

1. **Choose the right engine** → [references/04-game-engines-matrix.md](references/04-game-engines-matrix.md)
   - Fast zero-dependency prototype / mini-game → `HTML5 Canvas` (start from [templates/starter-game.html](templates/starter-game.html))
   - Rich 2D sprite game → `Phaser 3`
   - 3D browser game → `Three.js`

2. **Choose your asset strategy** → [references/02-sprite-pipeline-integration.md](references/02-sprite-pipeline-integration.md)
   - **Zero-cost mode (default):** crisp procedural shapes/SVG/Canvas sprites with neon/editorial styling.
   - **AI sprite sheet mode (optional):** integrate with [`0x0funky/agent-sprite-forge`](https://github.com/0x0funky/agent-sprite-forge) for keyed animated sprite sheets (walk/jump/attack).

3. **Apply clean game architecture** → [references/01-game-loop-architecture.md](references/01-game-loop-architecture.md)
   - Fixed/clamped `dt`, clean state machine (`menu` → `playing` → `gameover`), instant zero-lag restart, DPR-scaled canvas.

4. **Add game feel & mobile controls** → [references/03-controls-and-game-feel.md](references/03-controls-and-game-feel.md)
   - Keyboard + tap/swipe touch support, hitstop, screen shake, particle bursts, audio hooks.

5. **Create a 9:16 game-trailer Reel (optional)** → [references/05-game-trailer-reels.md](references/05-game-trailer-reels.md)
   - Reuse [templates/GameTrailerHud.tsx](templates/GameTrailerHud.tsx) inside Remotion with [`universal-video-skill`](https://github.com/ashukumar-tech/universal-video-skill).

---

## Non-Negotiable Rules

- **Never ship unplayable boilerplate:** The game must render an active, visually clear start state immediately and support instant replay without refreshing the page.
- **Clamp delta time:** Always cap `dt` (`Math.min(dt, 0.05)`) so switching browser tabs never teleports players through walls.
- **Mobile + Desktop ready:** Every browser game must handle both keyboard and touch/pointer controls.
- **Credit upstream tools:** When integrating `agent-sprite-forge` or external assets, keep attribution intact (see [CREDITS.md](CREDITS.md)).
