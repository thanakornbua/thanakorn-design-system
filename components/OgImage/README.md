# OgImage

A 1200×630 link preview: eyebrow, one title of at most 10 words, wordmark and URL, on a field. Content stays inside the `canvas-og-gutter` (72px) safe area.

**Consumer provides:** `title`, `variant` matching the page's subject, optional `eyebrow`, `url`, `theme`.

- One fact per image; the page carries the rest.
- Pick the variant from the page's subject (see the surface rules), not for variety.
- `finish` (`mesh`, `watercolor`, `pixel`) paints the field; take it from `surfaceFor`. Add `seed` for watercolor and pixel, `cell` for pixel. One finish per deck or series.
- `pixelate={cell}` works with every finish, `texture` takes any overlay, and `dots` adds a corner DotGradient for communication (title and eyebrow narrow automatically so dots never sit under text).
- `surface="flat"` puts it on the page ground; with `dots` that is the AI Passport look (ember halftone fading from the corner). `dotTone` and `dotPitch` tune the field.
