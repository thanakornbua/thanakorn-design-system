# KeyFigure

One measured number, large, exact and tabular, with what it is and where it came from. The system's core idea: a measured number is the interface.

**Consumer provides:** `value` (string or number; `null` renders `unknown`, never 0), `unit` (kept attached), `label`, `note` (source or method, in mono), `estimate` to prefix `≈`, `size` (`sm` 48, `md` 96, `lg` 128px).

- One KeyFigure per surface leads; a second one is `sm`.
- Estimates always show `≈` and say the method in `note` ("interpolated").
- On a GradientField it reads in `on-field`. In ember only when the number is the viewer's own (ember at 24px+).
