# Button

Pill-shaped action. `primary` fills with `action` (clinical blue) and `on-action` text; `secondary` is `surface` with a `border-control` outline; `ghost` is an `action`-coloured text link.

**Consumer provides:** a verb label as `children` ("View work", "Download", "Try again"), `variant`, optional `size="sm"`, `href` to render a link, `disabled`.

- One `primary` per view. Pair it with a `secondary` or `ghost`, never two primaries.
- Labels say what happens. No "Click here", no exclamation marks, `→` only on ghost links that navigate.
- Hover darkens to `action-hover` over `duration-fast-02`; press scales to 0.98; focus shows the 2px `focus` ring with a 2px offset.
- Never ember, never a gradient fill. On a GradientField use `primary` or put the button on a glass Card.
