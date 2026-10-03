# Card

The one container. `surface` is the default; `data` inverts to `code-bg` with mono text for numbers and specs; `glass` is a frosted plate that only lives on a GradientField.

**Consumer provides:** optional `eyebrow` (mono uppercase, e.g. `RESEARCH · 2025`), `title`, and `children` (a string becomes the body paragraph).

- `surface`: `surface` ground, 1px `border`, `radius-lg`, `shadow-sm`, `space-06` padding. One shadow, never stacked.
- `data`: for cohort summaries, specs and measured values. Never decoration.
- `glass`: `glass` fill, `glass-edge` hairline, `blur-glass` backdrop blur, `radius-xl`, `shadow-glass`. Text is `ink`. Outside a GradientField it is just a muddy card: don't.
- No coloured left-border accent bars; emphasis comes from the eyebrow in `action` or a GradientRule above the card.
