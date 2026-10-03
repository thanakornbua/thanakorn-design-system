The system for everything that carries Thanakorn Buathongtanakarn's name: thanakorn.site and its tools, research posters and papers, talk decks, TCAS and scholarship portfolios, proposals, share cards and link previews. It holds at four scales: an app screen, a printed sheet, a 1920×1080 slide and a 1080×1350 share card.

> **Core idea:** a measured number is the interface, and colour is where it lives. Show the one figure that answers the question, large and exact, on calm ground; let a living gradient carry the mood around it, never the facts.

Three sources, one language: **clinical precision** (a cool near-white canvas, one blue for action, restraint), **Lifedots** (graphite, dots that count time, an ember "now"), and **Carbon's structure** (the 2x spacing scale, layering, productive vs expressive type and motion). The new layer is **nature-built gradients**, mixed in OKLCH, used on hero surfaces and as thin accents.

**Tone:** calm, sharp, confident, unexpectedly deep. **The single rule:** never overstate, in copy or in colour.

---

## Content fundamentals

- **Voice:** first person, plain and declarative, a builder's register: what was made, what it does, what it measured. "I look system failures in the eye." Short sentences. No hedging, no hype, no exclamation marks, no superlatives.
- **Person:** "I" as Tan; "you" only when addressing the reader (contact copy, instructions). Never "we" for one person.
- **Casing:** sentence case for headings and buttons. UPPERCASE only in the mono `label` style (eyebrows, metadata, badges) at 0.08em tracking.
- **Numbers carry the argument.** "Median 41 min" beats "very slow". Units stay attached; values with units sit in `data` (Plex Mono) or a KeyFigure. Tabular digits always.
- **Honesty markers:** estimates get `≈` plus the method ("interpolated"); missing values read `unknown` / `ไม่ทราบ`, never 0; ranges are labelled as ranges; summaries of official data say `ไม่ใช่เว็บไซต์ทางการ` (not an official site). Claims about use are not claims about benefit.
- **Bilingual:** English-first for headings, labels and errors; Thai wherever the audience is Thai, in the same stack. Pair subjects `ฟิสิกส์ (Physics)`. Thai dates `10 มี.ค. 2570` with the Gregorian date secondary `10 Mar 2027`; times `15:28 น.` only for real instants. Thai lines are written, not machine-translated, and run shorter.
- **No emoji, no slogans, no decorative icons.** A label is a label.
- **On-brand copy:**
  - Eyebrow: `RESEARCH · 2025`, `HEALTH POLICY · 2025`, `// cohort.summary`, `วันสำคัญถัดไป`
  - Headline: "Triage latency in Bangkok EDs", "Data that reaches the bedside"
  - Figure: `23 min` · "Median door-to-triage" · `was 41 min · n = 312`
  - Estimate: `≈ #17,811 · interpolated · of 91,539`
  - Pull quote: *"The bottleneck was never the doctors. It was the queue they could not see."*
  - Actions: "View work", "Download PDF", "Read paper →", "Try again", `ดาวน์โหลด`
  - Contact: "I read everything, and I reply to what I can act on."

---

## Visual foundations

### Themes
Two complete themes, switched with `data-theme` on any element: **Light** (`background` #f7f8fa, `ink` #0f0f0e) and **Graphite** (`background` #1a1a1a, `ink` #ffffff). Every token has a value in both; build and check every surface in both. Gradient stops change with the theme: pastel in Light (ink text), deep in Graphite (white text), so `on-field` always reads.

### Colour roles
- **Neutrals and layering (from Carbon):** `background` is layer 0; `surface` is layer 1 (cards, inputs, nav); `surface-2` is layer 2 inside a surface. Never nest a third layer; use a border instead. Body copy is `ink`, secondary `text-2`, metadata `muted`; all three hold 4.5:1 on all three layers in both themes.
- **Action (clinical blue):** `action` is the one interactive colour: primary buttons, links, active nav, selection, section eyebrows. Text on it is `on-action`. Never body copy, never a decorative fill.
- **Ember (now):** `ember` marks the present and the self: the wordmark's dot, today's dot, the viewer's own value, a running timer. Scarce: one or two per surface. Never a button, link or text under 24px; use `ember-text` when it must be small text. Blue (action) and orange (now) sit opposite on the wheel so they never get confused, including for red-green colour-blind readers.
- **Status:** `success`, `warning`, `urgent` (text and icons) with `*-subtle` grounds. Always with a word; success and urgent are never told apart by hue alone.
- **Borders:** `border` for decorative hairlines, `border-strong` for emphasis (the header's bottom edge), `border-control` (3:1) for anything you can click or type into.
- **Focus:** a solid 2px `focus` ring at a 2px offset on every focusable element (blue in Light, white in Graphite).

### Gradients: hero surfaces and accents only
Four nature fields, each four OKLCH stops: **dawn** (apricot, coral, rose, orchid), **lagoon** (mint, aqua, sky, periwinkle), **canopy** (lime, leaf, jade, glacier), **dusk** (amber, ember, magenta, iris). The method is in the *Gradients* section.

- **Hero surfaces** (GradientField): page heroes, title and section slides, share cards, link previews, covers. One per screen. Holds display type, a KeyFigure, a wordmark and glass Cards; never paragraphs, tables or forms.
- **Accents** (GradientRule, ProgressBar fill): thin lines between each variant's `-strong-1` and `-strong-2` stops, which hold 3:1 on flat grounds. One or two per page, matching the page's field.
- **Never:** gradient text, gradient buttons, gradient borders on cards, gradients behind long copy, more than one field variant per screen, animated hue cycling.
- **Choosing a field:** `dawn` personal pages and talks; `lagoon` research, health, data; `canopy` biology, robotics, making; `dusk` launches and announcements.

### Finishes, textures, pixels and dots
A field is four choices: **finish** `mesh` (GradientField, default) or `watercolor` (Wash); **pixelate** `{cell}` on any finish (`pixel` = pixelated mesh, PixelField); **texture** `paper | grain | halftone | linen | none` on any finish; and the **accent**: `dots` (DotGradient — an ember halftone fading from a corner, the AI Passport look, on a flat ground or a field) for communication, or a line otherwise. Watercolor suits personal, writing and nature; pixel suits robotics, games and tools; clinical subjects always stay mesh and never pixelate. Flat personal pages may carry `paper` at low strength; flat research pages may carry Contours. Never under data. `PixelSprite` marks and `pixel-display` / `pixel-label` type may sit on any finish, but not in clinical or formal work. `surfaceFor()` returns all four choices; the method and 200-combination contrast measurements are in *Finishes, textures, pixels and dots*.

### Glass
The `glass` Card is the only translucent surface: `glass` fill, `glass-edge` hairline, `blur-glass` backdrop blur, `radius-xl`, `shadow-glass`, `ink` text. It exists only on a GradientField. Nowhere else: no frosted nav bars, no frosted modals.

### Type
One stack per role, never swapped:
- **Geist** (sans): display, UI, numbers. Expressive styles `figure` 128, `display` 72, `headline` 48 for heroes and slides (tight tracking, 600); productive styles `heading-1` 32 to `caption` 12 for UI.
- **IBM Plex Serif**: long-form only, `serif-body` 18/1.75 for essays and abstracts at `measure`, `serif-quote` for one pull quote per page.
- **IBM Plex Mono**: `label` (uppercase eyebrows, badges), `data` (values with units, IDs), `code`.
- **IBM Plex Sans Thai**: all Thai, `thai-body` 16/1.8 and `thai-heading` 24/1.45; the extra leading keeps tone marks from clipping.
Weights 400, 500, 600 only. Display numbers use tabular digits.

### Spacing and layout
Carbon's scale, exact: `space-01` 2 · `space-02` 4 · `space-03` 8 · `space-04` 12 · `space-05` 16 · `space-06` 24 · `space-07` 32 · `space-08` 40 · `space-09` 48 · `space-10` 64 · `space-11` 80 · `space-12` 96 · `space-13` 160. Content caps at `container` (72rem); prose at `measure` (42rem). Gutters `gutter` 16px on phones, `gutter-wide` 32px from 672px. The sticky header is `header-height` 56px, `surface` with a `border-strong` bottom edge and no background change on scroll. Never squeeze spacing to fit more; cut content.

### Shape and depth
`radius-sm` 4 badges · `radius-md` 8 inputs · `radius-lg` 14 cards · `radius-xl` 24 fields and glass · `radius-pill` buttons, tags, tracks. One shadow per element: `shadow-sm` resting cards, `shadow-md` menus, `shadow-glass` glass on a field. Shadows are cool-neutral in Light and black in Graphite; never coloured.

### Motion
Carbon's two modes. **Productive** (`ease-productive`, `duration-fast-02` to `duration-moderate-02`) for UI: hover colour, toggles, menus. **Expressive** (`ease-expressive`, `duration-slow-01`/`slow-02`) for heroes: a field fading in, a figure settling. Press is `scale(0.98)`. No bounce, no parallax, no looping motion, never count a live value up from zero. `prefers-reduced-motion` removes all of it; everything resolves to its final state for print and PDF.

### Imagery
No stock photos, no illustration. Visuals are data, type, dots and the gradient fields. Real source images (screenshots, scans, clinical figures) sit on `surface` with a `border` hairline, never on a gradient.

---

## Iconography

- **Logo: the dot-grid mark.** A 4×4 Lifedots grid on an `ink` tile: ten past dots in `surface`, one `ember` "today" dot, five future dots in `muted` (`brand/logo/`). Use it for avatars, favicons and app icons of the main identity.
- **Wordmark:** `thanakorn` in Geist 600 with an `ember` dot as the full stop; short form `tan.`. Use it wherever the name is read.
- **Sub-services** (the tools behind thanakorn.site) take a `PixelSprite` on a `surface` tile as their logo, never the dot-grid mark: Uptime Kuma `pulse`, Homebox `box` (`brand/sprites/`).
- **Pixel marks** (`PixelSprite`) are otherwise the one exception to "no decorative icons", and only beside the pixel finish.
- **Lucide only**, 1.5px stroke at 20px+, 2px at 16px, `currentColor`, always beside a text label. Fixed meanings: `arrow-up-right` opens an external site in a new tab; `arrow-right` goes somewhere inside the site; `rotate-ccw` retries.
- **Typed glyphs over icons:** `→` on navigating links, `·` as the mono separator, `≈` for estimates, and clinical notation (`±`, `128/84`).
- **No emoji, ever.** Icon-only buttons carry an `aria-label`; decorative icons are `aria-hidden`.

---

## Components and templates

Primitives: `Wordmark` · `Button` · `Badge` · `Card` (surface, data, glass) · `GradientField` · `KeyFigure` · `DotGrid` · `ProgressBar` · `GradientRule`.
Finishes, textures and accents: `Wash` · `PixelField` · `Texture` · `DotGradient` · `DotScale` · `Contours` · `PixelSprite`.
Templates: `Slide` (1920×1080: title, section, figure, evidence, quote, statement, closing) · `ShareCard` (1080×1350) · `OgImage` (1200×630) · `Masthead` (document and page headers).
All on `window.Thanakorn`; each has a README with what the consumer provides and the do's and don'ts.

**Before building any surface, decide its treatment:** call `Thanakorn.surfaceFor({ role, words, hasData, medium, tone, subject, partOfSet })` and follow the returned `surface` (`field`, `accent` or `flat`), `variant`, `finish`, `pixelate`, `texture` and `accent`. Templates take `finish`, `pixelate`, `texture`, `dots`, `seed` and `cell` directly. The rules behind it, with worked decisions, are in the *When to use a gradient* section. The templates already apply them; `surface` on a Slide may only override toward quieter. The *Examples* asset group holds contact sheets of every template with its decision.
