// Builds dist/tokens.css from tokens.json. Run: node scripts/build-tokens-css.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const t = JSON.parse(readFileSync(new URL("../tokens.json", import.meta.url), "utf8"));
const themes = t.color.themes.map((x) => x.id);
const first = themes[0];
const pick = (v, theme) => (typeof v === "string" ? v : v[theme] ?? v[first]);
const val = (v, theme) => pick(v, theme).replace(/^\{(.+)\}$/, "var(--$1)");

const perTheme = [...t.color.tokens, ...(t.shadow?.tokens ?? [])];
const plain = ["spacing", "radius", "duration", "easing", "opacity", "blur", "zIndex"]
  .flatMap((k) => t[k]?.tokens ?? []);

const block = (theme) =>
  perTheme
    .filter((x) => theme === first || typeof x.value !== "string")
    .map((x) => `  --${x.name}: ${val(x.value, theme)};`)
    .join("\n");

let css = `/* thanakorn. tokens, generated from tokens.json. Do not edit by hand. */\n`;
for (const f of t.type.fonts) {
  const range = f.file.includes("latin-ext")
    ? " unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;"
    : "";
  css += `@font-face { font-family: "${f.family}"; src: url("../${f.file}"); font-weight: ${f.weight}; font-style: ${f.style}; font-display: swap;${range} }\n`;
}
css += `\n:root, [data-theme="${first}"] {\n${block(first)}\n}\n`;
for (const th of themes.slice(1)) css += `\n[data-theme="${th}"] {\n${block(th)}\n}\n`;
css += `\n:root {\n${plain.map((x) => `  --${x.name}: ${x.value};`).join("\n")}\n`;
css += Object.entries(t.type.families).map(([k, v]) => `  --font-${k}: ${v};`).join("\n") + `\n}\n`;
for (const g of t.type.groups) for (const s of g.styles) {
  const fam = s.family ?? g.family;
  css += `\n.${s.name} { font-family: var(--font-${fam}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight};${s.letterSpacing ? ` letter-spacing: ${s.letterSpacing};` : ""}${s.textTransform ? ` text-transform: ${s.textTransform};` : ""} }`;
}
mkdirSync(new URL("../dist", import.meta.url), { recursive: true });
writeFileSync(new URL("../dist/tokens.css", import.meta.url), css + "\n");
console.log(`dist/tokens.css: ${perTheme.length} themed + ${plain.length} plain tokens`);
