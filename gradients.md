# Gradients

How the four nature fields are built, so a new one can be made the same way and still belong.

## Why OKLCH

sRGB mixes numbers, not perceptions. A straight sRGB blend from coral to periwinkle passes through a greyish, darker middle because the channels average out, and equal steps in hex are unequal steps to the eye: yellows look far lighter than blues at the "same" value. OKLCH separates **L** (perceived lightness), **C** (chroma, how vivid) and **h** (hue angle), so a field can hold one lightness while only the hue moves. Every stop in a field shares L and caps C, which is why the fields feel even and why text contrast is predictable everywhere on them.

- **Light theme stops:** L 0.84, C up to 0.13. Pastel, airy; `on-field` is `ink` (at least 11:1 on every stop).
- **Graphite theme stops:** L 0.47, C up to 0.14. Deep, saturated; `on-field` is white (at least 6.4:1 on every stop).
- **Accent stops (`-strong-1`, `-strong-2`):** L 0.60 / 0.74, C up to 0.17 / 0.14, for thin lines on flat UI, at least 3:1 on `background`, `surface` and `surface-2`.
- **Gamut mapping:** where a hue cannot reach the target chroma inside sRGB (cyans and magentas clip first), chroma is reduced in 0.002 steps until it fits. Hue and lightness are never moved to make a colour fit.

The components ask the browser to interpolate in OKLCH too (`linear-gradient(in oklch …)`), with an sRGB declaration first as the fallback for older browsers.

## Why nature

Each field's four hues sit inside one arc of the wheel that occurs together in the world, so the blend never crosses a muddy complement:

| Field | Hues (h°) | Seen in | Use for |
| --- | --- | --- | --- |
| `dawn` | 55 → 30 → 0 → 320 | sunrise over the river | personal pages, talks |
| `lagoon` | 165 → 200 → 235 → 270 | Andaman shallows | research, health, data |
| `canopy` | 125 → 150 → 185 → 215 | rain-forest light | biology, robotics, making |
| `dusk` | 70 → 35 → 350 → 290 | monsoon dusk | launches, announcements |

Hue always travels the short way round between neighbours. No field spans more than about 140°.

## The mesh

A GradientField layers three soft radial glows (stop 1 top-left, stop 4 top-right, stop 3 bottom) over a 125° linear base through all four stops, on a `stop 2` ground. It reads like light falling through air, not a diagonal stripe.

## Grain

A long, low-chroma ramp across 1920px gets only a few dozen distinct 8-bit values per channel, and the eye exaggerates each step into a visible band (Mach bands). A fine monochrome noise layer at `opacity-grain` in soft-light blend shifts pixels by one or two code values, which dithers the steps away. Keep grain on for screens and exports; turn it off (`grain={false}`) only for vector print.

## Making a new field

1. Pick four hues inside a 150° arc that you can name from nature.
2. Set Light stops at L 0.84, C 0.13 and Graphite stops at L 0.47, C 0.14; gamut-map by chroma only.
3. Set `-strong-1` / `-strong-2` from the first and last hue at L 0.60 / 0.74.
4. Check: `on-field` at least 4.5:1 on all eight stops; `-strong` at least 3:1 on all three grounds in both themes.
5. Add the four `<name>-1…4` and two `<name>-strong-1/2` tokens and a `data-variant` rule; never hand-tune a hex.
