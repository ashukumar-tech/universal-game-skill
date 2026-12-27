# 01 — Game Loop & Architecture

Back to [SKILL.md](../SKILL.md)

- **State Machine:** Keep explicit states: `'menu' | 'playing' | 'gameover'`.
- **Clamped Delta Time:** Always clamp `dt = Math.min((now - last) / 1000, 0.05)` so backgrounding a tab never breaks physics.
- **DPR Scaling:** Scale canvas internal buffer by `Math.min(window.devicePixelRatio || 1, 2)` for crisp rendering on mobile and Retina screens.
- **Zero-Reload Restart:** Reset score, timers, entities, particles, and velocity inside one `resetGame()` function triggered by `Space`, `R`, or tap.
- **Best Score Persistence:** Save high score in `localStorage` safely (wrapped in `try/catch`).
