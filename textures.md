# Finishes, textures, pixels and dots

A field (see *When to use a gradient*) is built from four independent choices, all using the same four nature stops:

1. **Finish:** `mesh` (GradientField, default) or `watercolor` (Wash). `pixel` is shorthand for a pixelated mesh (PixelField).
2. **Pixelate:** `pixelate={cell}` turns **any** finish into pixel art.
3. **Texture:** `texture="paper | grain | halftone | linen | none"` on **any** finish.
4. **Accent:** `dots` (DotGradient, an ember halftone fading from a corner) or a line (GradientRule); dots are the accent for communication, on a flat ground or a field.

`surfaceFor()` returns all four. One combination per deck, per series and per site section.

## Finish

| Finish | Use for | Default texture |
| --- | --- | --- |
| `mesh` | research, launches, anything else | `grain` |
| `watercolor` | personal, writing, portfolio, biology, nature | `paper` |
| `pixel` (= mesh + pixelate) | robotics (SKRC), games, tools, Lifedots and time | none |

Clinical, medicine and health subjects always get `mesh` with no pixelation; `surfaceFor` enforces it.

### Watercolor (Wash), how it is painted
Five seeded pigment blobs in the field's four stops, built up in the order a painter would:

1. **Wet halo (wet-on-wet bleed):** each blob, 20% larger, pushed by two noise layers (a slow wobble and fine feathering) and blurred hard, at `opacity-wash-halo`. Neighbouring colours run into each other here, which is where the soft mixing comes from.
2. **Body:** the blob itself with a radial fill that is lighter in the middle and stronger toward the edge, because pigment migrates to a drying edge. Blurred less, so shapes still read.
3. **Pooled rims:** a thin sharper outline at the edge, masked by low-frequency noise so it only appears in places, like real tide lines. Light uses the variant's `-strong` stops; Graphite uses near-black so rims only darken.
4. **Blooms (backruns):** three cauliflower-edged patches where water flowed back into drying paint, lifting pigment toward paper with a faint rim.
5. **Granulation:** fine pigment speckle, then the paper texture.

In Light, every layer **multiplies** onto warm paper (`wash-paper`). That is how transparent pigment actually mixes (subtractive), so overlaps get deeper and never greyer. In Graphite the paper takes 72% of stop 2 and pigment sits on it normally. `seed` fixes the painting; pick one per piece and keep it.

### Pixelate, any finish
- **Mesh:** cells are sampled along the mesh axis, bent by low-frequency noise, and each cell is one of the four stops.
- **Watercolor:** the painting is rendered once, shrunk to one sample per cell, then **quantised** to the field palette (the four stops, the paper or tinted ground, and the pool colour). For each cell the two nearest palette colours are found in OKLab (a perceptual colour space), and a Bayer 4×4 threshold picks between them. Paper shows through as pixels too.
- Because every output pixel is a palette colour, text contrast is bounded by the palette, not by chance. Cells: 16px screens, 20–24px cards and previews, 24–40px slides.

### Textures, any finish
`paper` (lit fibres), `grain` (film grain, dithers banding), `halftone` (riso dots), `linen` (book-cloth weave). On fields they run at medium strength; on flat surfaces only `strength="low"` and only for personal, writing, portfolio and nature moments. Never under tables, charts, forms, code or dashboards. One texture per surface.

### Pixel sprites, any finish
`PixelSprite` marks and the `pixel-display` / `pixel-label` styles may sit on any finish or a flat moment. Not in clinical, research-results or formal documents. Pixel type is English only.

## Dot accents (DotGradient)

A halftone dot field that fades out from a corner: the accent for communication, taken from the AI Passport cards.

- **One colour.** `ember` by default (`action`, `ink`, or `field` for the variant's two strong stops dithered). Brightness and dot size fall off together with distance from the corner, with a little low-frequency noise so it reads as printed, not computed.
- **Grid:** one pitch for the whole canvas (templates use canvas width ÷ 30: 36px on a 1080 card, 40px on a link preview, 64px on a slide), dot radius about 16% of the pitch at full strength, 45% of that when faint.
- **Corners:** `top-right` is the default; `"both"` adds a smaller field in the bottom-left (reach 0.8 and 0.4 of the canvas width).
- **Knock-out:** dots that would sit under any line of text in the same container are capped at 16% strength automatically, so text stays readable wherever the field reaches. Turn it off only for text-free surfaces (`protectText={false}`).
- **Where:** communication — announcements, launches, invites, newsletters, emails, posters, share cards, link previews, workshop slides. Works on a flat ground (the AI Passport look: `surface="flat" dots`) or on any field. `GradientRule look="dots"` and `Masthead accent="dots"` give the same field as a fading line.
- **With it:** `DotScale` shows a level as filled vs dim dots (tier 3 of 5), and the ember KeyFigure carries the one number that matters.
- **Measured:** 36 combinations (OgImage, ShareCard, Slide × both themes × flat/field × ember/ink/action dots, both corners on): darkest pixel under text ≥ 4.7:1 (ink dots on a Graphite field) and ≥ 5.8:1 with ember dots.

## Contours

Topographic lines for flat research and health moments, fading in from the right so the text column stays clean. One per page, never under data.

## Measured contrast on rendered pixels

200 combinations (2 themes × 4 variants × 5 finish/pixelate set-ups × 5 textures), corner dots on, darkest pixel under every line of text against `on-field`:

| | mesh | mesh, pixelated | watercolor | watercolor, pixelated | pixel |
| --- | --- | --- | --- | --- | --- |
| Light | ≥ 8.1:1 | ≥ 8.8:1 | ≥ 5.0:1 | ≥ 8.3:1 | ≥ 8.8:1 |
| Graphite | ≥ 5.1:1 | ≥ 5.4:1 | ≥ 5.2:1 | ≥ 5.0:1 | ≥ 5.4:1 |

Flat textures at low strength: `muted` ≥ 4.6:1, `ink` ≥ 14.7:1. Any change to these layers must be re-measured the same way before it ships.
