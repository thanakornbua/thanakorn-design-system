# GradientRule

A thin gradient divider: the smallest accent, carrying a page's field colour into flat UI using the variant's two `-strong` stops.

**Consumer provides:** `variant` (match the page's GradientField), `weight` (`hair` 2px, `regular` 3px, `bold` 6px).

- Above a section heading, under the site header, at the top of a highlight card. One or two per page.
- Decorative only (`role="presentation"`); never the sole separator between interactive regions.
- `look="dots"` draws a DotGradient rule instead: the accent for communication (announcements, newsletters, invites). `fade="both"` centres it.
