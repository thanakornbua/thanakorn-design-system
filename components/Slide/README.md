# Slide

A 1920×1080 talk slide that applies the gradient rules itself: `title`, `section`, `closing` and `figure` slides sit on a GradientField; `evidence`, `quote` and `statement` stay flat with one GradientRule.

**Consumer provides:** `kind`, one `variant` and one `theme` for the whole deck, and the content props for that kind: `eyebrow`, `title`, `subtitle` (title, closing); `index`, `title` (section); `figure`, `unit`, `label`, `note`, `estimate` (figure); `eyebrow`, `title`, `rows` with a header row, `note` (evidence); `title` as the quote and `subtitle` as the source (quote). Optional `footer`, `page`, `scale`, and `tone="sombre"` to force every slide flat.

- Deck rhythm: title → section → evidence/figure/quote → section → … → closing. Fields mark the doors; flat slides hold the content.
- Never put more than one figure on a figure slide or more than about 6 table rows on an evidence slide; split instead.
- `surface` overrides the decision; only use it to go quieter (field → flat), never louder.
- Example content in previews is illustrative, not a real result.
- `finish` (`mesh`, `watercolor`, `pixel`) paints the field; take it from `surfaceFor`. Add `seed` for watercolor and pixel, `cell` for pixel. One finish per deck or series.
- `pixelate={cell}` works with every finish, `texture` takes any overlay, and `dots` adds a corner DotGradient for communication (title and eyebrow narrow automatically so dots never sit under text).
