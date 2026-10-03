# Texture

An overlay that gives a surface a material: `paper`, `grain`, `halftone`, `linen`. Put `<Texture kind="paper" />` as the first child of a container with the class `th-textured`.

**Consumer provides:** `kind`, `strength` (`low` on flat surfaces; `medium` only on fields).

- On fields: any texture on any finish — mesh, watercolor, pixel or pixelated — via the field's `texture` prop (medium strength). Defaults: grain on mesh, paper on watercolor, none on pixel.
- On flat surfaces: low strength, personal, writing, portfolio and nature moments only (when `surfaceFor` returns `texture: "paper"`).
- Never under tables, charts, forms, code or dashboards.
- Measured at low strength: `muted` at least 4.6:1 and `ink` at least 14.7:1 on the darkest textured pixel, both themes.
- One texture per surface. Don't stack paper on grain.
