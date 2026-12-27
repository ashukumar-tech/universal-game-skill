# 03 — Controls, Physics & Game Feel ("Juice")

Back to [SKILL.md](../SKILL.md)

- **Dual Controls:** Always wire keyboard (`Space`, `ArrowUp`, `W`, `R`) **and** `pointerdown` / touch so Reels viewers can play right on their phone.
- **Coyote Time & Jump Buffering:** Give `80–120ms` forgiveness so jumps feel snappy instead of frustrating.
- **Hitstop & Screen Shake:** Freeze 2–4 frames and apply a decaying `6–10px` shake on collisions.
- **Particle Bursts:** Spawn 10–18 tiny sparks on jumps, pickups, and game over.
- **Readable Contrast:** Keep player & hazards visually distinct from the background (`#EF4444` hazards, `#F9FAFB` player, `#07070A` background).
