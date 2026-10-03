# When to use a gradient

Every surface gets exactly one of three treatments: **field** (a GradientField behind it), **accent** (flat surface plus a GradientRule or a gradient ProgressBar), or **flat** (no gradient at all). Decide before laying anything out. When in doubt, choose the quieter one.

The bundle has the same logic as a function: `Thanakorn.surfaceFor({ role, words, hasData, medium, tone })` returns `{ surface, variant, reason }`. Agents call it and follow the result; people read this page.

## The field test — all five must hold

1. **It is a moment, not a workspace.** An entrance or identity surface: a page hero, a title, section or closing slide, a share card, a link preview, a cover, an announcement header. Something you glance at, not something you work in.
2. **Few words, large type.** At most about 25 words on the field, every one at 24px or larger, or on a `glass` Card. A paragraph means flat.
3. **Nothing to read precisely.** No table, chart, form, code, list of results, or row of figures to compare. One KeyFigure is fine: one number is a moment; five numbers are data.
4. **One per view.** No other field already on screen, on this slide, or in this viewport. A deck uses one variant from start to finish.
5. **The medium can carry it.** A screen, a projected slide, a share image, a colour print. Not a black-and-white print, a fax or scan, an email body, a form someone fills in, or an official submission page.

All five yes → **field**. Any no → go to accent.

## The accent test

The surface is flat, but the page belongs to something that has a field elsewhere (the site, the deck, the campaign), or it shows one headline progress value. Use **one** GradientRule under the masthead or above the key section, or a gradient ProgressBar for the single progress value that matters. Otherwise → **flat**.

## Always flat, whatever the test says

- App and tool UI in use: dashboards, the study timer, statistics, settings, tables, forms, search results, error and empty states.
- Research papers, abstracts, posters' results panels, proposals' budget and timeline sections, anything a reviewer reads closely.
- Charts and their backgrounds. Data colour is for data.
- Behind photos, screenshots, scans or clinical figures.
- **Sombre content:** mortality, patient harm, incidents, condolences, safety notices. A soft rainbow there reads as not taking it seriously. Use flat `background` and plain type.
- Official, formal or third-party-branded contexts: TCAS forms, school letterhead, a hospital's or competition's own template.

## Choosing the variant

| Subject | Variant |
| --- | --- |
| Personal pages, about, talks about yourself, portfolio covers | `dawn` |
| Research, health policy, clinical data, medicine | `lagoon` |
| Robotics (SKRC), biology, building and making, competitions | `canopy` |
| Launches, releases, announcements, celebrations | `dusk` |

If two fit, pick by the audience's first impression: calm (`lagoon`) beats loud (`dusk`) for reviewers and examiners.

## Choosing finish, pixelation, texture and accent

`surfaceFor()` returns `finish`, `pixelate`, `texture` and `accent` alongside `surface` and `variant`:

| Subject | Finish | Default texture |
| --- | --- | --- |
| personal, writing, portfolio, biology, nature | `watercolor` | `paper` |
| robotics, making, competition, game, tool, time | `pixel` (mesh, pixelated) | none |
| research, launch, release, announcement, anything else | `mesh` | `grain` on the field |
| clinical, medicine, health | always `mesh`, never pixelated | `grain` on the field |

- **Any finish can be pixelated** (`pixelate: cell`) and **any finish can take any texture** (`texture`). Ask for them in the query; the clinical override still applies. A pixelated field drops its default texture unless you name one.
- **Flat pages:** `texture: "paper"` (low strength) only for personal, writing, portfolio and nature; otherwise none.
- **Accent:** `dots` for communication (announcements, invites, newsletters, emails, posters, share cards, link previews, launches); `line` for every other accent surface. For communication, a flat ground with an ember dot field (`surface="flat" dots`) is an equal choice to a gradient field — the quieter one when the piece carries several figures or a list (like the AI Passport tier card).
- **Pixel sprites** may sit on any finish, except in clinical, research-results or formal documents.

Method and measurements: *Finishes, textures, pixels and dots*.

## Choosing the theme

- **Light:** documents, print, daytime reading, anything that may be printed or exported to PDF, portfolios for admissions.
- **Graphite:** projected talks in dark rooms, Lifedots and time tools, evening share cards, screens that sit beside other dark UI.
A deck uses one theme throughout. A share card may use either, but a series uses one.

## Worked decisions

| Surface | Decision | Why |
| --- | --- | --- |
| Talk title slide | field · lagoon | a moment, 9 words, one per slide |
| Talk evidence slide with a 5-row table | accent | table must be read; deck has a field elsewhere |
| Talk quote slide | flat | serif quote at 64px is the moment; a field would compete |
| Talk single-number slide | field | one KeyFigure is a moment |
| Share card for a result | field · canopy | glance surface, 1 figure, under 25 words |
| Link preview | field | identity surface, 1 line |
| Essay page | accent | long prose; rule under the masthead |
| Study-timer dashboard | flat | workspace with live data |
| Abstract PDF for a conference | flat | read closely, printed |
| Post about an ED death audit | flat | sombre content |
| TCAS portfolio cover page | field · dawn | identity moment, colour print or PDF |
| TCAS portfolio inner pages | flat (accent rule allowed) | read closely by examiners |
| SKRC competition share card | field · canopy · pixel · dots | robotics subject, glance surface, communication |
| Workshop invite email header | accent · dots band | communication, flat |
| Personal essay page | accent + paper texture | long prose, personal subject |
| Clinical talk asking for watercolor | field · lagoon · mesh | clinical subjects stay mesh |
