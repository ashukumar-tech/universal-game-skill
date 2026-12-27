# 02 — Sprite Pipeline Integration (`agent-sprite-forge` + Zero-Cost Fallback)

Back to [SKILL.md](../SKILL.md)

Choose the asset path that fits your budget and goal:

## Option A — Zero-Cost Procedural Mode (Default)
- Build sharp, high-contrast Canvas/SVG characters, trails, and geometric hazards right inside code.
- Zero API keys, zero image generation latency, instant shareable single-file HTML games.

## Option B — AI Animated Sprite Sheets (`agent-sprite-forge`)
Use [`0x0funky/agent-sprite-forge`](https://github.com/0x0funky/agent-sprite-forge) when you need:
- Walk, jump, idle, and attack animation loops
- Automated Python chroma/soft-matte keying, color locking & frame registration
- Engine exports: PNG atlas, WebM transparent alpha, Godot `SpriteFrames`, Aseprite JSON, Tiled/LDtk maps

```bash
git clone https://github.com/0x0funky/agent-sprite-forge.git
cd agent-sprite-forge
python -m pip install -r requirements.txt
```

Drop exported PNG atlases into your game's `assets/` folder and slice frames cleanly using `ctx.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh)`.
