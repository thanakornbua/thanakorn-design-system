# DotGradient

A halftone dot field that fades out from a corner: the dot accent for communication (the AI Passport look). One colour, ember by default; brightness and dot size fall off together with distance, with slight noise so it reads as printed.

**Consumer provides:** a positioned container and a box for the field (corner fields usually `position: absolute; inset: 0`), `corner` (one or an array), optional `tone` (`ember`, `action`, `ink`, `field`), `reach`, `pitch`, `size`, `gamma`, `strength`, `seed`. Shapes: `corner` (default), `rule`, `band`, `fill`.

- Templates do this for you: `dots` (`true` = top-right, `"both"` adds bottom-left), `dotTone`, `dotPitch` on Slide, ShareCard and OgImage, on a flat ground (`surface="flat"`) or any field. `GradientRule look="dots"` and `Masthead accent="dots"` give the fading-line version.
- Dots under any line of text in the same container are knocked down to 16% automatically (`protectText`), so text holds contrast wherever the field reaches; measured ≥ 4.7:1 across 36 template combinations.
- Communication only: announcements, launches, invites, newsletters, emails, posters, share cards, link previews. One dot field per surface (a second corner counts as the same field).
- Pair with `DotScale` for levels and an ember KeyFigure for the one number that matters.
