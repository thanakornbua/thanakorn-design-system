# ProgressBar

Continuous progress on a pill track, filled with a field gradient (an accent use) or plain `action`, always with a numeric readout.

**Consumer provides:** `value`, `max` (default 100), `label`, optional `valueText` ("23 / 40 min"), `variant` for the gradient, `solid` for dense UI.

- The fill runs between the variant's two `-strong` stops (e.g. `lagoon-strong-1` → `lagoon-strong-2`), which hold 3:1 against the track in both themes. The mono readout still states the value.
- Use `solid` inside tables and forms; keep gradient fills for headline progress (a timer, a campaign).
- Never animate from zero on load; set the real value.
