# PixelField

The mesh, pixelated: the gradient sampled per cell along the mesh axis, bent by low-frequency noise so it reads like terrain, and Bayer-dithered between the four stops. `finish="pixel"` in templates and `GradientField pixelate={cell}` both render this. (For a pixelated watercolor, use `Wash pixelate`.)

**Consumer provides:** `variant`, `cell` (16px screens, 20–24px cards, 24–40px slides), `seed`, `children`, optional `texture` (default none; any texture is allowed), `minHeight`, `flat`.

- Every pixel is exactly one stop, so `on-field` text holds the stop contrast everywhere (measured at least 5.7:1 with any texture).
- Pair with `PixelSprite` and the `pixel-display` / `pixel-label` styles; keep body copy in Geist.
- Never for clinical, medicine or health subjects.
- Repaints on resize and on theme change (canvas, client-side). For static exports, render at the final size.
