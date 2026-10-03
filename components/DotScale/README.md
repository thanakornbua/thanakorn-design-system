# DotScale

A level shown as dots: filled (`dot-past`) up to the value, dim (`dot-future`) after. For tiers, depth, difficulty or intensity — tier 3 of 5.

**Consumer provides:** `value`, `max` (default 5), `size` (`lg` default, `md`), and a `label` for screen readers ("Think: depth 3 of 5").

- Always next to a word that names the level; the dots repeat it, they don't replace it.
- For counts over time (days to a deadline) use DotGrid; for continuous progress use ProgressBar.
