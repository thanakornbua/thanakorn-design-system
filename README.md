<p align="center"><img src="assets/cover.png" alt="thanakorn. cover: wordmark with an ember full stop, colour blocks and a dot grid" width="900"></p>

<p align="center">
  <img alt="themes" src="https://img.shields.io/badge/themes-Light%20%C2%B7%20Graphite-1a1a1a?style=flat-square">
  <img alt="action" src="https://img.shields.io/badge/action-%231a6fad-1a6fad?style=flat-square">
  <img alt="ember" src="https://img.shields.io/badge/ember-now-f05a1a?style=flat-square">
  <img alt="colour" src="https://img.shields.io/badge/colour-OKLCH-1a7f5a?style=flat-square">
  <img alt="components" src="https://img.shields.io/badge/components-20-656b74?style=flat-square">
  <img alt="react" src="https://img.shields.io/badge/React-18-0f0f0e?style=flat-square">
  <img alt="type" src="https://img.shields.io/badge/type-Geist%20%C2%B7%20IBM%20Plex-3d4148?style=flat-square">
  <img alt="visibility" src="https://img.shields.io/badge/repo-private-c0392b?style=flat-square">
</p>

# thanakorn. design system

The system for everything that carries Thanakorn Buathongtanakarn's name: thanakorn.site and its tools, research posters and papers, talk decks, TCAS and scholarship portfolios, proposals, share cards and link previews.

> A measured number is the interface, and colour is where it lives. Show the one figure that answers the question, large and exact, on calm ground. Never overstate, in copy or in colour.

Exported from Claude Design. See [SOURCE.md](SOURCE.md) for provenance and how to re-sync.

## Look

| Light | Graphite |
| --- | --- |
| <img src="assets/components-light.png" alt="Buttons, badges, card, key figure and progress bar in Light"> | <img src="assets/components-graphite.png" alt="The same components in Graphite"> |

Both screenshots come from [`examples/index.html`](examples/index.html). Add `?graphite` to the URL for the dark theme.

## Logo and sub-service marks

| Main logo | Uptime Kuma | Homebox |
| --- | --- | --- |
| <img src="brand/logo/logo-192.png" width="96" alt="Dot-grid logo: 4×4 dots on an ink tile, one ember dot"> | <img src="brand/sprites/pulse-192.png" width="96" alt="Pixel pulse sprite"> | <img src="brand/sprites/box-192.png" width="96" alt="Pixel box sprite"> |
| `brand/logo/` | `brand/sprites/pulse*` | `brand/sprites/box*` |

The dot grid is the main mark. Sub-services take a `PixelSprite` tile. SVG plus 512, 192 and 32 px PNGs, in Light and Graphite. Rebuild everything, cover included, with `node brand/build.mjs`.

## What is in here

| Path | What |
| --- | --- |
| [`BRAND.md`](BRAND.md) | The brand book: voice, themes, colour roles, type, spacing, shape, motion, iconography. Start here. |
| [`surfaces.md`](surfaces.md) | When a surface gets a gradient **field**, an **accent** rule, or stays **flat**. Decide before layout. |
| [`gradients.md`](gradients.md), [`textures.md`](textures.md) | How the four OKLCH nature fields, finishes, pixels and dot accents are built and measured. |
| [`tokens.json`](tokens.json) | Every token, with a Light and a Graphite value and a usage note. The source of truth. |
| [`dist/tokens.css`](dist/tokens.css) | Generated CSS custom properties, `@font-face` and type classes. Rebuild with `node scripts/build-tokens-css.mjs`. |
| [`components/`](components) | `bundle.js` (global `window.Thanakorn`), `bundle.css`, `index.d.ts`, and a README and preview per component. |
| [`fonts/`](fonts) | Geist (variable) and IBM Plex Sans Thai. IBM Plex Serif, Mono and Pixelify Sans load from Google Fonts. |
| [`assets/Examples/`](assets/Examples) | Contact sheets of every template, finish, combination and dot accent, in both themes. |
| [`integrations/`](integrations) | Themes for Uptime Kuma (status page CSS + logo) and Homebox (nginx proxy that injects CSS + icons). |
| [`brand/`](brand) | Dot-grid logo, sub-service sprite tiles and `build.mjs`, which renders them and the cover. |
| [`_claude-design-type/`](_claude-design-type) | Reference copy of the Claude Design runtime and format docs that produced this system. |

## Use it

```html
<link rel="stylesheet" href="dist/tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
<!-- on <html>: data-theme="light" (default) or data-theme="graphite" -->
```

```js
const T = window.Thanakorn, h = React.createElement;
const { surface, variant } = T.surfaceFor({ role: "hero", words: 9, subject: "research" });
// follow the result: "field" | "accent" | "flat"
ReactDOM.createRoot(root).render(h(T.KeyFigure, { value: 23, unit: "min", label: "Median door-to-triage" }));
```

## Components

**Primitives:** Wordmark · Button · Badge · Card · GradientField · KeyFigure · DotGrid · ProgressBar · GradientRule  
**Finishes and accents:** Wash · PixelField · Texture · DotGradient · DotScale · Contours · PixelSprite  
**Templates:** Slide (1920×1080) · ShareCard (1080×1350) · OgImage (1200×630) · Masthead

## The rules in short

- Two themes, **Light** (`background` `#f7f8fa`) and **Graphite** (`#1a1a1a`). Check every surface in both.
- One interactive colour, `action`. `ember` means "now" and stays scarce. Status colours always come with a word.
- Gradients belong on hero surfaces only, one per view, and as thin accent rules. Never under data, forms, tables, code or sombre content.
- Working UI such as dashboards and status pages is flat, with at most one accent rule.
- Geist for display and UI, IBM Plex Serif for long-form, IBM Plex Mono for labels and data, IBM Plex Sans Thai for Thai. Weights 400, 500, 600.
- No emoji, no slogans, no decorative icons. Numbers carry the argument, with their units attached.

## Examples

<img src="assets/Examples/thanakorn-contact-sheet-light.png" alt="Contact sheet of every template with its surface decision, Light" width="900">

More sheets in [`assets/Examples/`](assets/Examples): finishes, combinations and dot accents, each in Light and Graphite.

## Licence

No licence is set for the design itself; all rights reserved by the owner. Geist and the IBM Plex families are licensed under the SIL Open Font License.
