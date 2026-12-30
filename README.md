# Universal Game Skill

> **Turn text prompts into playable 2D/3D browser games AND viral 9:16 game-trailer Reels** — a modular, agent-agnostic `SKILL.md` workflow that pairs AI coding agents (**Antigravity, Claude Code, Cursor, Codex, Gemini**) with sprite pipelines like [`agent-sprite-forge`](https://github.com/0x0funky/agent-sprite-forge), starter game engines (`HTML5 Canvas`, `Phaser`, `Three.js`), and [`universal-video-skill`](https://github.com/ashukumar-tech/universal-video-skill).

<p align="center">
  <a href="https://github.com/ashukumar-tech/universal-game-skill/stargazers"><img src="https://img.shields.io/github/stars/ashukumar-tech/universal-game-skill?style=for-the-badge&color=EF4444" alt="GitHub Stars" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT License" /></a>
  <a href="SKILL.md"><img src="https://img.shields.io/badge/Format-SKILL.md%20%2B%20AGENTS.md-111827?style=for-the-badge" alt="Agent Skill Format" /></a>
  <a href="llms.txt"><img src="https://img.shields.io/badge/GEO-llms.txt%20Ready-22C55E?style=for-the-badge" alt="llms.txt Ready" /></a>
</p>

<p align="center">
  <a href="#why-this-is-different">Why This Is Different</a> •
  <a href="#comparison">Comparison</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#repository-map">Structure</a> •
  <a href="#faq">FAQ</a>
</p>

---

## Why This Is Different

[`0x0funky/agent-sprite-forge`](https://github.com/0x0funky/agent-sprite-forge) is an awesome trending open-source tool that focuses on **generating clean, keyed, animated 2D sprite sheets & map assets** via a deterministic Python pipeline.

**`universal-game-skill` doesn't replace it — it completes the full game-to-audience pipeline:**

1. **Sprite Assets (Upstream Credit):** Cleanly integrates with `agent-sprite-forge` (optional) **OR** procedural Canvas/SVG assets for zero-cost builds.
2. **Playable Game Engine Rules:** Guardrails for `HTML5 Canvas`, `Phaser 3`, and `Three.js` (fixed-timestep game loop, collision math, mobile touch controls, crisp pixel rendering, restart state).
3. **Zero/Low-Cost Agent Routing:** Pairs directly with [`antigravity-unlimited-kit`](https://github.com/ashukumar-tech/antigravity-unlimited-kit) so students & indie devs can build games without burning expensive API credits.
4. **Built-in 9:16 Game Trailer / Reel Pipeline:** Connects to [`universal-video-skill`](https://github.com/ashukumar-tech/universal-video-skill) (`Archetype 10`) with a drop-in Remotion HUD overlay (`templates/GameTrailerHud.tsx`) so you can ship your game **and** its viral launch Reel from the same repo.

---

## Comparison: `agent-sprite-forge` vs `universal-game-skill`

| Feature | `0x0funky/agent-sprite-forge` (Asset Pipeline) | `ashukumar-tech/universal-game-skill` (Full Game + Launch Kit) |
| :--- | :---: | :---: |
| **Primary Focus** | 2D animated sprites, keying, loops & maps | End-to-end **playable browser games + launch Reels** |
| **Sprite Sheet Python Pipeline** | ✅ Built-in (NumPy/Pillow/SciPy) | 🔗 Optional integration + attribution |
| **Zero-Asset / Procedural Fallback** | ❌ Needs image/video API routes | ✅ Built-in Canvas/SVG starter rules |
| **Full Playable Game Architecture** | ⚠️ Asset-first | ✅ Fixed-timestep loop, collisions, HUD, touch controls |
| **Browser Starter Template** | ⚠️ Minimal | ✅ Drop-in single-file HTML5 playable runner (`templates/starter-game.html`) |
| **Multi-Agent Support** | Claude Code, Codex, Grok, Antigravity | **Antigravity, Claude Code, Gemini, Cursor, Codex** |
| **Free / BYOM Model Router Pairing** | ❌ Bring paid image/video keys | ✅ Pairs with [`antigravity-unlimited-kit`](https://github.com/ashukumar-tech/antigravity-unlimited-kit) |
| **9:16 Viral Reel / Trailer HUD** | ❌ Not included | ✅ Drop-in Remotion `GameTrailerHud.tsx` + `universal-video-skill` link |
| **GEO / AI Search Index (`llms.txt`)** | ❌ | ✅ Included |

> **Credit:** Full respect and attribution to [`0x0funky/agent-sprite-forge`](https://github.com/0x0funky/agent-sprite-forge) for pioneering deterministic AI-assisted sprite sheet pipelines. See [CREDITS.md](CREDITS.md).

---

## Quick Start

### 1. Clone the Skill

```bash
git clone https://github.com/ashukumar-tech/universal-game-skill.git .skills/universal-game-skill
```

### 2. Optional: Add `agent-sprite-forge` for AI Sprite Sheets

If you want AI-generated animated sprite sheets (walk/jump/attack cycles) instead of procedural Canvas shapes:

```bash
git clone https://github.com/0x0funky/agent-sprite-forge.git
cd agent-sprite-forge
python -m pip install -r requirements.txt
```

### 3. Build Your First Game With Any AI Agent

Open your project in **Antigravity, Claude Code, Gemini, Cursor, or Codex** and prompt:

> *"Read `.skills/universal-game-skill/SKILL.md` and build a fast neon-red cyberpunk endless runner using `templates/starter-game.html` rules with keyboard + mobile touch controls, score/speed HUD, and a clean instant restart."*

---

## Repository Map

```text
universal-game-skill/
├── SKILL.md                          # Main router for AI coding agents
├── AGENTS.md                         # Universal multi-agent working agreement
├── llms.txt                          # GEO manifest for AI search & LLMs
├── CREDITS.md                        # Upstream open-source attribution
├── LICENSE                           # MIT License
├── references/
│   ├── 01-game-loop-architecture.md  # Fixed timestep, delta clamping, state machine
│   ├── 02-sprite-pipeline-integration.md # Connecting agent-sprite-forge + zero-cost fallback
│   ├── 03-controls-and-game-feel.md  # Keyboard, touch, hitstop, screen shake, juice
│   ├── 04-game-engines-matrix.md     # HTML5 Canvas vs Phaser 3 vs Three.js vs Godot
│   └── 05-game-trailer-reels.md      # Turning gameplay into 9:16 Reels (universal-video-skill)
├── templates/
│   ├── starter-game.html             # Playable zero-dependency HTML5 runner starter
│   └── GameTrailerHud.tsx            # Remotion 9:16 game-trailer HUD overlay
└── adapters/
    └── AGENTS-SETUP.md               # 1-minute setup for Antigravity, Claude, Gemini, Cursor, Codex
```

---

## FAQ

### How is `universal-game-skill` different from `agent-sprite-forge`?
`agent-sprite-forge` excels at generating and processing 2D sprite sheets and map assets. `universal-game-skill` sits *one layer above* it: it gives AI agents the rules to build a complete, smooth, playable browser game (with or without paid sprite APIs), optimize controls and juice, and package a 9:16 viral launch Reel with Remotion.

### Do I need paid API keys to build games with this skill?
No. You can build playable 2D games immediately using procedural Canvas/SVG graphics via `templates/starter-game.html`, and pair it with [`antigravity-unlimited-kit`](https://github.com/ashukumar-tech/antigravity-unlimited-kit) for free coding model routing.

### Which AI coding tools does it support?
It uses portable Markdown (`SKILL.md` + `AGENTS.md`) and works with **Antigravity, Claude Code, Gemini CLI / Work Mode, Cursor, and OpenAI Codex**.

### Is it free and open source?
Yes — MIT Licensed. See [LICENSE](LICENSE).

---

<p align="center">
  Built by <strong><a href="https://github.com/ashukumar-tech">Ashu Kumar</a></strong> • <a href="https://arnzo.com">ARNZO™</a><br />
  Part of the ARNZO Open-Source Agent Skills Suite:
  <a href="https://github.com/ashukumar-tech/universal-video-skill">universal-video-skill</a> •
  <a href="https://github.com/ashukumar-tech/universal-horror-reel-skill">universal-horror-reel-skill</a> •
  <a href="https://github.com/ashukumar-tech/antigravity-unlimited-kit">antigravity-unlimited-kit</a> •
  <a href="https://github.com/ashukumar-tech/universal-seo-skill">universal-seo-skill</a>
  • <a href="https://github.com/ashukumar-tech/premium-site-audit-skill">premium-site-audit-skill</a>
</p>
