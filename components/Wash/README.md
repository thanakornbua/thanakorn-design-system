# Wash

The watercolor finish of a field, painted in layers the way a wash dries: a wet-on-wet halo where neighbouring colours bleed together, a body that is lighter in the middle and stronger at the edge, intermittent pooled rims, blooms (backruns), granulation and paper. For personal, writing, portfolio and nature moments.

**Consumer provides:** `variant`, `seed` (keep one per piece), `children`, optional `texture` (default `paper`), `pixelate` (cell size: renders the same painting as pixel art, quantised to the field palette in OKLab with Bayer dithering), `minHeight`, `flat`.

- Same field rules as GradientField: a moment, about 25 large words at most, nothing to read precisely, one per view.
- Text is `on-field`; measured at least 5.0:1 in both themes on the darkest pixel under text, across all textures and with pixelation.
- Never for clinical, medicine or health subjects; `surfaceFor` forces those to mesh.
- Don't animate it or re-seed it per page load; a wash is a painting, not a screensaver.
- Pixelated washes render client-side on a canvas; export at final size.
