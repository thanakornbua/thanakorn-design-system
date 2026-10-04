# PixelSprite

Twelve-by-twelve pixel marks drawn from tokens: `pulse`, `heart`, `robot`, `leaf`, `sun`, `drop`, `dots`, `box`, `slides`. Original marks for this system.

**Consumer provides:** `name`, `size` in px (a multiple of 12 keeps pixels crisp: 24, 36, 48, 60), `label` when it carries meaning.

- Allowed on any finish (mesh, watercolor, pixel) and on flat moments; they are the single exception to "no decorative icons". Best with robotics, games, tools, time and playful communication.
- Colours come from `ink`, `action`, `ember`, `canopy-strong-1` and `dot-future`, so they follow the theme.
- Never in clinical, research-results or formal documents.
- As a **sub-service logo** (Uptime Kuma `pulse`, Homebox `box`, slides. `slides`) the sprite sits on a `surface` tile with a `border-strong` edge: `brand/sprites/`, built by `node brand/build.mjs`.
