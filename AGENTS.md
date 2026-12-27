# AGENTS.md

Universal instructions for AI coding agents using `universal-game-skill`.

1. Start by reading [SKILL.md](SKILL.md). Load only the specific guide inside `references/` needed for the task.
2. Prefer starting simple prototypes from [templates/starter-game.html](templates/starter-game.html) so the user gets a playable game immediately.
3. Always clamp frame delta (`Math.min(dt, 0.05)`), scale canvas by `window.devicePixelRatio`, and include instant restart (`Space` / `R` / tap button).
4. If the user asks for a launch Reel or trailer, follow [references/05-game-trailer-reels.md](references/05-game-trailer-reels.md) and reuse [templates/GameTrailerHud.tsx](templates/GameTrailerHud.tsx).
5. Preserve upstream credits in [CREDITS.md](CREDITS.md).
