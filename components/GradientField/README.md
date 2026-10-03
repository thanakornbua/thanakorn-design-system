# GradientField

The hero surface: four nature stops (`dawn`, `lagoon`, `canopy`, `dusk`) mixed as a soft mesh in OKLCH, with a film-grain dither. Text on it is `on-field`.

**Consumer provides:** `variant`, `children` (headline, KeyFigure, glass Cards), optional `minHeight`, `flat` for full-bleed slides and share cards, `grain={false}` only for print.

- Where: page heroes, title and section slides, share cards, link previews, covers. One field per screen. Never behind body copy longer than two lines, tables or forms.
- Text sits directly on the field only at 24px+ or on a `glass` Card. Every stop holds at least 6.4:1 against `on-field` in both themes, so display type, a KeyFigure and labels are safe.
- Pick the variant by subject: `dawn` personal and talks, `lagoon` research and health, `canopy` biology, robotics and making, `dusk` launches and announcements.
- Don't layer two fields, rotate the gradient, animate hue, or recolour a stop. A new mood means a new four-stop set built the same way (see the Gradients section).
- `texture` takes any of `paper`, `grain` (default), `halftone`, `linen`, `none`. `pixelate={cell}` renders the field as pixel art (PixelField).
