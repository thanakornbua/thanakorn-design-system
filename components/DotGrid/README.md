# DotGrid

Countable units drawn as dots in three roles: `dot-past` (elapsed), `ember` (today, the next unit), `dot-future` (to come). From Lifedots.

**Consumer provides:** `total`, `elapsed`, `columns` (default 12), `size`, and a `label` for screen readers; set `today={false}` when there is no "now".

- Dots for discrete, countable units (days to a deadline, steps done). For continuous progress use ProgressBar.
- Always state the count in text nearby; `dot-future` is quiet by design and does not carry meaning alone.
- Keep it under ~400 dots; beyond that group by week or month.
