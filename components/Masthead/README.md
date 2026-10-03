# Masthead

The header for documents and pages. By default it is flat: eyebrow, title, standfirst and a mono meta line, closed by a GradientRule (the accent treatment). With `band` it becomes a short GradientField for a landing page.

**Consumer provides:** `title`, optional `eyebrow`, `dek` (one sentence), `meta` (Thai date · Gregorian date · reading time), `variant`, `band`.

- Essays, papers, proposals, portfolio inner pages: flat (the default).
- Section landing pages (Research, Writing, Projects) may use `band`; keep it under a third of the viewport and put no body copy in it.
- Never `band` above a dashboard or a form.
- `accent="dots"` swaps the line for a dot rule on communication pages. A `band` takes `finish`, `pixelate`, `texture` and `seed` like any field.
