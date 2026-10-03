# ShareCard

A 1080×1350 portrait card for social posts: eyebrow, a title of at most 12 words, at most one KeyFigure, and the wordmark. Always a field.

**Consumer provides:** `title`, `variant`, optional `eyebrow`, `figure` with `unit`/`label`/`note`/`estimate`, `url`, `theme`.

- A series of cards keeps one theme and one variant.
- If the post is sombre (a death, an incident), don't use a ShareCard; post plain text or a flat card.
- Export at scale 1 (1080×1350) as PNG with grain on.
- `finish` (`mesh`, `watercolor`, `pixel`) paints the field; take it from `surfaceFor`. Add `seed` for watercolor and pixel, `cell` for pixel. One finish per deck or series.
- `pixelate={cell}` works with every finish, `texture` takes any overlay, and `dots` adds a corner DotGradient for communication (title and eyebrow narrow automatically so dots never sit under text).
- `surface="flat"` puts it on the page ground; with `dots` that is the AI Passport look (ember halftone fading from the corner). `dotTone` and `dotPitch` tune the field.
- Free layout: pass `children` (plus `page` like "1 / 2" and `height={1920}` for a 9:16 story) and the card gives you the wordmark header, ground and dots; you compose the body with KeyFigure, DotScale and Cards.
